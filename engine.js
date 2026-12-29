// Progression rules. Pure functions, no page access, so they can be tested alone.
(()=>{
const SETS={12:4,10:3,6:3}, PCT={12:.70,10:.78,6:.90};
const floorTo=(w,s)=>Math.max(0,Math.round(Math.floor(w/s+1e-6)*s*100)/100);
const near=(w,s)=>Math.max(0,Math.round(Math.round(w/s)*s*100)/100);
// Same 1RM estimate Strong shows (Brzycki), reps capped at 12 where it stops being reliable
const e1rm=(w,r)=>r>0?w*36/(37-Math.min(r,12)):0;
const e5rm=(w,r)=>w*(1+Math.max(1,r)/30)/(1+5/30);
function conf(x,over={},sc=v=>v){ // jump sizes for one exercise, in kg. sc turns a kg step into the nearest pound step when lifting in lb
 const [,,eq,reg,o]=x, lower=reg=='l';
 const c={eq,lower,assist:!!o.assist,phases:o.phases||[12,10,6],
  jump:sc(o.jump||(eq=='db'||eq=='bw'?2.5:lower?5:2.5)),rd:sc(o.rd||2.5)};
 c.small=o.small?sc(o.small):eq=='bb'?sc(lower?2.5:1.25):c.jump;
 if(over.jump){c.jump=over.jump;c.rd=over.jump>=4.5?Math.min(c.rd,over.jump):over.jump;c.small=Math.min(c.small,over.jump)}
 c.half=eq=='db'||eq=='bw'?c.jump:Math.max(c.small<c.jump?c.small:0,lower?c.jump/2:c.jump); // on a cut
 return c}
const start=(c,phase,five)=>floorTo(five*PCT[phase],c.rd);
// Effort window for a set
function target(kind,phase,i,n,eq,deload){
 if(deload)return[6,7];
 if(kind!='main')return i==n-1?[9,10]:[7,9];
 if(phase==6)return[8,9];
 return i<n-1?[8,9]:[9,eq=='bb'?9.5:10]}
// st {w,ph,strikes}; en {kind,ph,n,half,deload,c,sets:[{w,r,rpe}]} (finished working sets only)
function next(st,en){
 const s=en.sets,c=en.c; st={strikes:0,...st}; if(!en.half)delete st.stall; // on a cut, jumps halve once a lift has missed
 if(en.deload)return{st,res:'deload',msg:'Deload. Weights pick up where they were'};
 if(!s.length)return{st,res:'none',msg:'Not done. Same next time'};
 const up=(w,j)=>Math.max(0,Math.round((c.assist?w-j:w+j)*100)/100);
 const J=en.half&&st.stall?c.half:c.jump, last=s[s.length-1];
 if(en.kind!='main'){
  const all=en.kind=='abs', hit=s.length>=en.n&&(all?s.every(x=>x.r>=15):last.r>=15), w=last.w;
  if(!hit)return{st:{...st,w},res:'hold',msg:all?'Same weight until every set hits 15':'Same weight until the last set hits 15'};
  const two=!all&&last.rpe&&last.rpe<=8, nw=up(w,two?J*2:J);
  return{st:{...st,w:nw},res:two?'up2':'up',msg:two?'15 with reps to spare. Two steps up':'15 reached. One step up'}}
 const R=en.ph,w0=s[0].w,dropped=s.some(x=>x.w<w0),short=s.map(x=>Math.max(0,R-x.r));
 const all=short.every(x=>!x), top=all&&!dropped?last.w:w0;
 if(all&&!dropped&&s.length<en.n)return{st:{...st,w:top},res:'hold',msg:'Sets missing. Same weight next time'};
 if(all&&!dropped){
  const ok={...st,ph:R,strikes:0};
  if(s.slice(0,-1).some(x=>x.rpe>=10))return{st:{...ok,w:top},res:'hold',msg:'An early set was already RPE 10. Repeat the weight'};
  const q=last.rpe;
  if(q>=10)return{st:{...ok,w:top},res:'hold',msg:'All reps, nothing left. Repeat the weight'};
  if(q&&q<=7)return{st:{...ok,w:up(top,J*2)},res:'up2',msg:'Reps to spare. Double jump'};
  if(q>9&&c.eq=='bb')return{st:{...ok,w:up(top,Math.min(J,c.small))},res:'up',msg:'Close to the limit. Smallest jump'};
  return{st:{...ok,w:up(top,J)},res:'up',msg:q?'On target. Standard jump':'All reps, no RPE logged. Standard jump'}}
 // one rep short on the last set only: a pass at the limit, not a fail
 if(!dropped&&s.length>=en.n&&short[short.length-1]==1&&short.slice(0,-1).every(x=>!x))
  return{st:{...st,ph:R,w:w0,strikes:0},res:'hold',msg:'One rep short on the last set. Repeat the weight'};
 const strikes=(st.ph==R?st.strikes:0)+1; if(en.half)st.stall=1; const keep=en.half?{stall:1}:{};
 if(strikes<2)return{st:{...st,ph:R,w:w0,strikes},res:'miss',msg:'Missed. Same weight, one more try'};
 const i=c.phases.indexOf(R), nx=c.phases[i+1];
 if(nx)return{st:{w:w0,ph:nx,strikes:0,...keep},res:'phase',msg:`Missed twice. Move to ${SETS[nx]}×${nx} at the same weight`};
 const five=e5rm(last.w,last.r), p0=c.phases[0], w=start(c,p0,five);
 return{st:{w,ph:p0,strikes:0,...keep},res:'reset',msg:`Cycle done. 5RM about ${E.show(near(five,.5))}, restart ${SETS[p0]}×${p0}`}}
// Warm-ups: formula [[pct,reps],...] against the working weight
function warmups(w,c,formula,bar=20,step=2.5){
 const out=[]; if(!(w>0)||c.assist)return out;
 for(const [p,r] of formula){let x=near(w*p/100,step); if(c.eq=='bb')x=Math.max(bar,x);
  if(x>0&&x<w-.05&&(!out.length||x>out[out.length-1].w+.05))out.push({w:x,r})}
 return out}
function plates(w,bar=20,set=[25,20,15,10,5,2.5,1.25]){let s=(w-bar)/2;const o=[];if(s<-.03)return null;for(const p of set)while(s>=p-.03){o.push(p);s-=p}return s>.05?null:o}
const LV=['Beginner','Novice','Intermediate','Advanced','Elite'];
function level(std,key,bw,one){ // interpolates between the published bodyweight rows
 const t=std[key]; if(!t||!bw||!one)return null; const b=std.bw,i=bw<b[1]?0:1,f=Math.max(-1,Math.min(4,(bw-b[i])/(b[i+1]-b[i])));
 const cut=t[i].map((v,k)=>v+(t[i+1][k]-v)*f); let n=-1; cut.forEach((v,k)=>{if(one>=v)n=k});
 const lo=n<0?0:cut[n],hi=n<4?cut[n+1]:cut[4];
 return{n,name:n<0?'Below beginner':LV[n],next:n<4?LV[n+1]:null,at:hi,prog:n<4?(n+1+(one-lo)/(hi-lo))/5:1}}
function mult(kg,bw){const x=kg/bw,d=Math.floor(x*2+1e-9)/2;return{x,done:d,next:d+.5,at:(d+.5)*bw}}
// ---------- calories ----------
// Mifflin-St Jeor times activity. sex: m, f or x (halfway). Returns null if the numbers don't make sense
function macros({w,h,a,act,goal,sex='m'}){if(!(w>=40&&w<=250&&h>=130&&h<=220&&a>=18&&a<=90))return null;
 const m2=(h/100)**2,rest=10*w+6.25*h-5*a+({m:5,f:-161}[sex]??-78),mt=Math.round(rest*act/50)*50,min=minK(rest,sex),low=goal=='cut'&&w/m2<20,d=low||goal=='maint'?0:goal=='bulk'?250:goal=='bulk2'?500:-Math.min(400,mt*.2);
 const k=Math.round(Math.max(d<0?Math.min(mt,min):rest,mt+d)/50)*50,rw=Math.min(w,30*m2),R=x=>Math.round(x/5)*5;let p=R(rw*2.2),f=R(rw*1.04);const cb=()=>Math.max(0,R((k-p*4-f*9)/4));
 while(cb()<100&&p-5>=rw*1.6)p-=5;while(cb()<100&&f-5>=rw*.7)f-=5;const c=cb();return{rest,mt,min,low,k,p,f,c,bmi:w/m2}}
const minK=(rest,sex)=>Math.round(Math.max(rest,sex=='f'?1200:1500));
// Weekly change aimed for, as a share of bodyweight: [slowest, fastest]
const AIM={bulk:[.0028,.007],bulk2:[.0049,.009],maint:[-.0025,.0025],cut:[-.0085,-.003]};
// Decides whether calories should move. pts: weigh-ins {t,w}; cur: {k,p,c,f}; from: when the current target began; n: changes so far; log: {d,avg} over the last 14 days
function adjust({pts,goal,cur,r,from,n=0,log={d:0,avg:0},now}){const D=864e5,st=from+(n?0:7*D),L=pts.filter(x=>x.t>=Math.max(st,now-21*D)&&x.t<=now).sort((a,b)=>a.t-b.t);
 if(!L.length||L.length<6||L[L.length-1].t-L[0].t<13*D||now-L[L.length-1].t>5*D)return{s:'wait',have:L.length,day:Math.max(0,Math.floor((now-from)/D)),need:n?14:21};
 const mt=L.reduce((s,x)=>s+x.t,0)/L.length,mw=L.reduce((s,x)=>s+x.w,0)/L.length,rate=L.reduce((s,x)=>s+(x.t-mt)*(x.w-mw),0)/L.reduce((s,x)=>s+(x.t-mt)**2,0)*7*D,[lo,hi]=AIM[goal].map(x=>x*mw),o={rate,lo,hi};
 if(rate>=lo&&rate<=hi)return{...o,s:'ok'};
 const up=rate<lo,step=goal=='maint'?100:150;
 if(log.d>=8&&(up?log.avg<cur.k*.9:log.avg>cur.k*1.1))return{...o,s:'hold',avg:log.avg};
 const k=up?Math.min(cur.k+step,Math.round(r.mt*1.35/50)*50):Math.max(cur.k-step,r.min,Math.round(r.mt*.7/50)*50);if(up?k<cur.k+50:k>cur.k-50)return{...o,s:'limit',up};
 let c=cur.c+(k-cur.k)/4,f=cur.f;if(c<50){f=Math.max(40,f-(50-c)*4/9);c=50}
 return{...o,s:'change',up,fast:rate<-.012*mw,to:{k,p:cur.p,c:Math.round(c),f:Math.round(f)}}}
// Rough calories for cardio: METs x kg x hours, including what the body burns at rest. METs follow the 2024 Adult Compendium, on the low side.
const WALK=[[1.6,2.3],[2.5,2.8],[3.5,3],[4.35,3.5],[5.15,3.8],[5.95,4.8],[7,5.8]],MET={'Incline walk':[4.5,6,8],'Treadmill run':[7,9,11],Bike:[4,6.8,8.8],Rower:[4.8,7,8.5],'Cross trainer':[4,5,9],'Stair climber':[7,9,9.3],Swim:[5,6,9],'Football or sport':[5,7,9],Other:[3,4,6]};
function burn(k,m,km,r,kg){if(!(kg>0&&m>0))return null;const v=km>0?km/m*60:0;let t;
 if(k=='Walk'){const s=v&&v<=8?v:3.5,i=WALK.findIndex(x=>x[0]>=s);if(i==0)t=2.3;else if(i<0)t=5.8;else{const[a,b]=WALK[i-1],[c,d]=WALK[i];t=b+(d-b)*(s-a)/(c-a)}}
 else if(k=='Treadmill run'&&v>=5&&v<=22)t=v+.3;else t=(MET[k]||MET.Other)[r>=8?2:r>0&&r<=4?0:1];
 return Math.round(t*kg*m/60/10)*10}
globalThis.E={burn,macros,adjust,AIM,show:w=>w+' kg',SETS,PCT,floorTo,near,e1rm,e5rm,conf,start,target,next,warmups,plates,level,mult,LV};
})();
