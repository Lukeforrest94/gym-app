// Barcode scanning: the camera, the Open Food Facts lookup and reading its answer. Only the barcode number is sent.
(()=>{
const digits=s=>String(s||'').replace(/\D/g,'');
// Last digit of a food barcode checks the rest, so a misread is thrown away
const valid=s=>{s=digits(s);if(![8,12,13,14].includes(s.length))return false;let t=0;[...s].reverse().forEach((d,i)=>t+=+d*(i%2?3:1));return t%10==0};
const norm=s=>{s=digits(s);return s.length==12?'0'+s:s};
const num=v=>v===''||v==null||!isFinite(+v)||+v<0?'':Math.round(+v*10)/10;
const TAG={gluten:'gluten',milk:'dairy',eggs:'egg',nuts:'nuts',peanuts:'nuts',fish:'fish',crustaceans:'shell',molluscs:'shell',soybeans:'soya'};
const tags=l=>[...new Set((Array.isArray(l)?l:[]).map(x=>TAG[String(x).replace(/^..:/,'')]).filter(Boolean))];
function parse(code,j){const p=j&&j.product;if(!p||j.status===0)return null;const n=p.nutriments||{},g=k=>num(n[k+'_100g']);
 let k=g('energy-kcal');if(k===''){const e=g('energy-kj')!==''?g('energy-kj'):g('energy');if(e!=='')k=num(e/4.184)}
 const size=String(p.quantity||''),serv=String(p.serving_size||''),ml=p.product_quantity_unit=='ml'||(!p.product_quantity_unit&&/\d\s*(ml|cl|l|litres?)\b/i.test(size||serv)),brand=String(p.brands||'').split(',')[0].trim(),nm=String(p.product_name_en||p.product_name||'').trim();
 return{code,n:(brand&&!nm.toLowerCase().includes(brand.toLowerCase())?brand+' '+nm:nm||brand).replace(/[<>]/g,'').trim().slice(0,60),u:ml?'ml':'g',k,p:g('proteins'),c:g('carbohydrates'),f:g('fat'),por:num(p.serving_quantity)||'',pack:num(p.product_quantity)||'',has:tags(p.allergens_tags),may:tags(p.traces_tags)}}
async function find(code){const a=new AbortController(),t=setTimeout(()=>a.abort(),12e3);try{const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${norm(code)}.json?fields=product_name,product_name_en,brands,quantity,product_quantity,product_quantity_unit,serving_size,serving_quantity,nutriments,allergens_tags,traces_tags`,{signal:a.signal,credentials:'omit',referrerPolicy:'no-referrer'});
 if(r.status==404)return null;if(!r.ok)throw Error('busy');return parse(norm(code),await r.json())}finally{clearTimeout(t)}}
let S=null,run=0;
const can=()=>!!navigator.mediaDevices?.getUserMedia;
// The reader is part of the app (zxing.js and its .wasm), so it doesn't depend on the browser having one
let Z=null;const reader=()=>Z=Z||new Promise((ok,no)=>{const e=document.createElement('script');e.src='zxing.js';e.onload=ok;e.onerror=()=>no(Error('reader'));document.head.append(e)}).then(()=>ZXingWASM.prepareZXingModule({overrides:{locateFile:p=>new URL(p,document.baseURI).href},fireImmediately:true})).catch(e=>{Z=null;throw e});
const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
async function read(v){const k=Math.min(1,1280/v.videoWidth);cv.width=Math.round(v.videoWidth*k);cv.height=Math.round(v.videoHeight*k);cx.drawImage(v,0,0,cv.width,cv.height);
 return(await ZXingWASM.readBarcodes(cx.getImageData(0,0,cv.width,cv.height),{formats:['EAN13','EAN8','UPCA'],tryHarder:true,maxNumberOfSymbols:4})).map(b=>digits(b.text)).find(valid)||''}
function stop(){run++;if(S){for(const t of S.getTracks())t.stop();S=null}}
// Reads until it sees the same valid barcode twice in a row
async function start(video,done){stop();const me=run;
 const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'environment',width:{ideal:1280},height:{ideal:720}}});if(me!=run){for(const t of s.getTracks())t.stop();return}
 S=s;video.srcObject=s;await video.play();await reader();let last='';
 const look=async()=>{if(me!=run)return;let c='';try{if(video.readyState>1&&video.videoWidth)c=await read(video)}catch(e){}if(me!=run)return;if(c&&c==last){stop();return done(norm(c))}if(c)last=c;setTimeout(look,100)};look()}
const light=()=>{const t=S?.getVideoTracks()[0];return t?.getCapabilities?.().torch?t:null};
globalThis.SCAN={valid,norm,parse,find,can,start,stop,light}})();
