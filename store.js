// Everything is saved on the phone first, one record at a time, then synced when there is signal.
// Record: {u: time changed, v: value, del?}. The newest u wins on every device.
(()=>{
const COL=['workouts','lifts','exset','body','food','config','plan','hist','bp','bloods','cardio','photos'],K='ol:';
const D={},dirty=new Set(); let lsOK=true,onChange=()=>{},state='Saved on this phone',db=null,assets=null,busy=false,again=false,timer;
const lsSet=(k,v)=>{try{localStorage.setItem(k,v);lsOK=true}catch(e){lsOK=false}};
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){lsOK=false;return null}};
try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(K+'d:'))D[k.slice(4+1)]=JSON.parse(localStorage.getItem(k))}
 JSON.parse(localStorage.getItem(K+'dirty')||'[]').forEach(p=>dirty.add(p))}catch(e){lsOK=false}
const keep=p=>lsSet(K+'d:'+p,JSON.stringify(D[p])),keepDirty=()=>lsSet(K+'dirty',JSON.stringify([...dirty]));
function put(p,v){D[p]={u:Date.now(),v};dirty.add(p);keep(p);keepDirty();soon()}
function del(p){D[p]={u:Date.now(),v:null,del:true};dirty.add(p);keep(p);keepDirty();soon()}
const get=p=>D[p]&&!D[p].del?D[p].v:undefined;
const all=c=>Object.keys(D).filter(p=>p.startsWith(c+'/')&&!D[p].del).map(p=>[p.slice(c.length+1),D[p].v]);
function take(p,r){ // a record from elsewhere
 if(!r||typeof r.u!='number'||!COL.includes(p.split('/')[0]))return false; const l=D[p];
 if(l&&l.u>=r.u){if(l.u>r.u&&!dirty.has(p)){dirty.add(p);keepDirty()}return false}
 D[p]=r.del?{u:r.u,v:null,del:true}:{u:r.u,v:JSON.parse(JSON.stringify(r.v))};dirty.delete(p);keep(p);keepDirty();return true}
const say=s=>{state=s;onChange('sync')};
// Photos: pictures live in the phone's own database, records only point at them
const idb=new Promise((ok,no)=>{try{const q=indexedDB.open('overload',1);q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}catch(e){no(e)}});idb.catch(()=>{});
const imgDo=async(mode,f)=>{const d=await idb;return new Promise((ok,no)=>{const t=d.transaction('img',mode),q=f(t.objectStore('img'));t.oncomplete=()=>ok(q.result);t.onerror=()=>no(t.error)})};
const img={put:(id,b)=>imgDo('readwrite',o=>o.put(b,id)),get:id=>imgDo('readonly',o=>o.get(id)).catch(()=>null),del:id=>imgDo('readwrite',o=>o.delete(id)).catch(()=>{})};
const rmQ=()=>JSON.parse(lsGet(K+'rm')||'[]');
const toB64=b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]);f.onerror=()=>no(f.error);f.readAsDataURL(b)});
async function photoUrl(id,v){let b=await img.get(id);if(!b&&v.asset&&db)return'/_blob/'+v.asset;const g=gh();
 if(!b&&v.gh&&g)try{const f=await api(g,`contents/photos/${id}.jpg`);if(f){b=new Blob([Uint8Array.from(atob(f.content.replace(/\s/g,'')),c=>c.charCodeAt(0))],{type:'image/jpeg'});await img.put(id,b)}}catch(e){}
 return b?URL.createObjectURL(b):null}
function photoDel(id){const v=get('photos/'+id);if(v&&(v.asset||v.gh)){lsSet(K+'rm',JSON.stringify([...rmQ(),{id,...v}]))}img.del(id);del('photos/'+id)}
async function pushPhotos(g){ // g: GitHub settings, or null for the Claude store
 let q=rmQ();for(const x of [...q]){if(g?!x.gh:!(x.asset&&assets))continue;
  if(g){const f=await api(g,`contents/photos/${x.id}.jpg`);if(f)await api(g,`contents/photos/${x.id}.jpg`,{method:'DELETE',body:JSON.stringify({message:'Remove photo',sha:f.sha})})}else try{await limit(assets.delete(x.asset))}catch(e){if(e.message=='timeout')throw e}
  q=q.filter(y=>y!=x);lsSet(K+'rm',JSON.stringify(q))}
 if(g?!g.photos:!assets)return;
 for(const [id,v] of all('photos')){if(g?v.gh:v.asset)continue;const b=await img.get(id);if(!b)continue;
  if(g){const f=await api(g,`contents/photos/${id}.jpg`);if(!f)await api(g,`contents/photos/${id}.jpg`,{method:'PUT',body:JSON.stringify({message:'Add photo',content:await toB64(b)})});put('photos/'+id,{...v,gh:true})}
  else{const a=await limit(assets.upload(b),40000);put('photos/'+id,{...v,asset:a.id})}}}
const limit=(pr,ms=12000)=>Promise.race([pr,new Promise((_,j)=>setTimeout(()=>j(Error('timeout')),ms))]);
// --- Claude database (when opened as an artifact)
function attach(x,as){db=x;assets=as||null;for(const c of COL)try{db.collection(c).onSnapshot(s=>{let ch=false;for(const d of s.docs)ch=take(c+'/'+d.id,d.data())||ch;if(ch)onChange('data');if(!s.metadata||!s.metadata.fromCache)soon()},()=>say('Could not read the synced copy'))}catch(e){}}
async function pushDb(){await pushPhotos(null);for(const p of [...dirty]){const r=D[p];await limit(db.doc(p).set(r.del?{u:r.u,v:null,del:true}:{u:r.u,v:r.v}));if(D[p].u==r.u)dirty.delete(p);keepDirty()}}
// --- GitHub (when installed as an app): one JSON file per kind of record in a private repo
const gh=()=>{try{return JSON.parse(lsGet(K+'gh')||'null')}catch(e){return null}};
const fileOf=p=>{const c=p.split('/')[0];return c=='workouts'?`workouts-${new Date(+p.split('/')[1].slice(1)||0).getFullYear()}.json`:c+'.json'};
const b64=s=>{const b=new TextEncoder().encode(s);let o='';for(let i=0;i<b.length;i+=8192)o+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(o)};
const un64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
async function api(g,path,o={}){const r=await limit(fetch(`https://api.github.com/repos/${g.repo}/${path}`,{cache:'no-store',...o,headers:{Authorization:'Bearer '+g.token,Accept:'application/vnd.github+json'}}),20000);
 if(r.status==404)return null;if(!r.ok){const e=Error('GitHub '+r.status);e.status=r.status;throw e}return r.json()}
async function syncGh(g){await pushPhotos(g);
 const list=await api(g,'contents/')||[],seen=JSON.parse(lsGet(K+'sha')||'{}');let ch=false;
 const files=new Map(list.filter(f=>f.name.endsWith('.json')).map(f=>[f.name,f.sha]));
 const mine=new Set([...dirty].map(fileOf));
 for(const name of new Set([...files.keys(),...mine])){
  if(files.has(name)&&seen[name]==files.get(name)&&!mine.has(name))continue;
  for(let tryN=0;;tryN++){
   const f=files.has(name)||tryN?await api(g,'contents/'+name):null;let remote={};
   if(f){const txt=f.content?un64(f.content):un64((await api(g,'git/blobs/'+f.sha)).content);remote=JSON.parse(txt)}
   for(const [p,r] of Object.entries(remote))ch=take(p,r)||ch;
   const send=[...dirty].filter(p=>fileOf(p)==name);
   if(!send.length){if(f)seen[name]=f.sha;break}
   const at=Object.fromEntries(send.map(p=>[p,D[p].u]));for(const p of send)remote[p]=D[p];
   try{const o=await api(g,'contents/'+name,{method:'PUT',body:JSON.stringify({message:'Sync '+name,content:b64(JSON.stringify(remote)),...(f?{sha:f.sha}:{})})});
    if(!o)throw Error('Repo not found, or the token cannot write to it');
    seen[name]=o.content.sha;for(const p of send)if(D[p].u==at[p])dirty.delete(p);keepDirty();break}
   catch(e){if((e.status==409||e.status==422)&&tryN<2)continue;throw e}}}
 lsSet(K+'sha',JSON.stringify(seen));if(ch)onChange('data')}
async function sync(){
 const g=gh();if(!db&&!g){state='Saved on this phone';return}
 if(busy){again=true;return}busy=true;clearTimeout(timer);
 try{if(navigator.onLine===false)throw Error('offline');
  if(db)await pushDb();else await syncGh(g);say('Synced '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))}
 catch(e){const off=e.message=='offline'||e.message=='timeout'||e instanceof TypeError;
  say(off?`No signal. ${dirty.size} change${dirty.size==1?'':'s'} waiting`:e.status==401?'GitHub token refused. Make a new one':e.message);timer=setTimeout(sync,60000)}
 busy=false;if(again){again=false;soon()}}
const soon=()=>{clearTimeout(timer);timer=setTimeout(sync,1500)};
addEventListener('online',soon);document.addEventListener('visibilitychange',()=>document.hidden||soon());
globalThis.ST={put,del,get,all,take,sync,attach,limit,img,photoUrl,photoDel,on:f=>onChange=f,get state(){return lsOK?state:'This phone is blocking storage. Nothing will be kept'},get waiting(){return dirty.size},
 gh,setGh:v=>{lsSet(K+'gh',JSON.stringify(v));lsSet(K+'sha','{}');for(const p in D)dirty.add(p);keepDirty();return sync()},
 local:(k,v)=>v===undefined?JSON.parse(lsGet(K+k)||'null'):lsSet(K+k,JSON.stringify(v)),
 dump:()=>JSON.stringify(D),load:t=>{let n=0;for(const [p,r] of Object.entries(JSON.parse(t)))if(take(p,r)){dirty.add(p);n++}keepDirty();soon();return n}};
})();
