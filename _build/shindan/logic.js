const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const LAB=(k,v)=>QS.find(q=>q.k===k).o.find(o=>o[0]===v)[1];
const km=(a,b)=>{const t=Math.PI/180,x=(b[1]-a[1])*t*Math.cos((a[0]+b[0])/2*t),y=(b[0]-a[0])*t;return 6371*Math.hypot(x,y)};
const band=d=>d<115?0:d<420?1:2;
function inSeason(f,ms,t){if(!f.s)return true;return ms.some(m=>{const a='2027-'+String(m).padStart(2,'0')+'-01',b='2027-'+String(+m+2).padStart(2,'0')+'-31';return f.s<=b&&f.e>=(a>t?a:t)&&b>=t})}
const W={kind:3.2,who:2,place:2.6,joy:2,char:1.3};
// a={kind:[..],who:[..],...} → 合った答え hit / 合わなかった答え miss を理由つきで返す
function rate(f,a){let v=f.s?.35:0;const hit=[],miss=[];let ok=0,all=0;
 for(const k in W){const p=(a[k]||[]).filter(x=>x!=='any');if(!p.length)continue;all++;const m=p.filter(x=>f.r[x]);v+=W[k]*(m.length/p.length);if(m.length)ok++;m.forEach(x=>hit.push([LAB(k,x),f.r[x],W[k]]));p.forEach(x=>{if(!f.r[x])miss.push(LAB(k,x))})}
 const fr=a.from&&a.from[0],tr=a.trip&&a.trip[0];
 if(fr&&tr&&tr!=='any'){all++;const d=km(FROM[fr],f.at),w={near:0,mid:1,far:2}[tr],g=Math.abs(band(d)-w),r=Math.max(10,Math.round(d/10)*10);if(!g){ok++;v+=3;hit.push([LAB('trip',tr),`${LAB('from',fr)}（${{hk:'札幌',th:'仙台',kt:'東京',ks:'長野',tk:'名古屋',ki:'大阪',cs:'福山',ky:'福岡'}[fr]}）から直線で約${r}km`,1.5])}else{v-=g===1?1.2:5;miss.push(LAB('trip',tr))}}
 const ms=a.season||[];if(ms.length&&ms.length<4){all++;if(inSeason(f,ms,today())){ok++;v+=f.s?2:1.6;hit.push([ms.map(m=>LAB('season',m)).join('、'),f.s?'会期は'+md(f):'会期がなく、通年で訪ねられる',1.4])}else{v-=5;miss.push('時期')}}
 return{f,v,hit:hit.sort((p,q)=>q[2]-p[2]),miss,ok,all}}
function rank(a){const t=today();return F.filter(f=>!f.e||f.e>=t).map(f=>rate(f,a)).sort((x,y)=>y.v-x.v)}
function md(f){if(!f.s)return'通年';const p=d=>{const[y,m,q]=d.split('-');return[+y,+m+'/'+ +q]},a=p(f.s),b=p(f.e);return a[1]+'–'+(b[0]>2027?'翌':'')+b[1]}
// 答えから絵の性格を決める: 街(+)/自然(-), 静か(+)/にぎやか(-), 手ざわり(+)/光(-)
function axes(a){const s=[.1,.1,.1],add=(k,m)=>(a[k]||[]).forEach(x=>{if(m[x])m[x].forEach((v,i)=>s[i]+=v)});
 add('place',{town:[.5,-.1,0],old:[.3,.1,.2],mus:[.3,.3,0],sato:[-.6,0,0],water:[-.6,0,-.2]});add('char',{deep:[0,.5,0],many:[.1,-.3,0],roam:[-.1,.2,-.1],meet:[0,-.6,0]});
 add('joy',{talk:[0,-.4,0],food:[0,-.2,0],make:[0,-.3,0],view:[-.2,.1,-.1],onsen:[-.2,.1,0],any:[0,.4,0]});add('kind',{photo:[0,0,-.5],media:[0,0,-.6],inst:[0,0,-.1],craft:[0,0,.5],arch:[.2,0,.4],sculp:[-.2,0,.3],paint:[0,0,.2]});
 return s.map(v=>Math.max(-1,Math.min(1,v)))}
function key(s){return s.map(v=>v>=0?'+':'-').join('')}
function seedOf(a){let h=7;for(const c of JSON.stringify(a))h=(h*31+c.charCodeAt())>>>0;return h%99991}
