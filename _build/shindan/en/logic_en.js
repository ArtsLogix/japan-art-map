const LAB=(k,v)=>QV.find(q=>q.k===k).o.find(o=>o[0]===v)[1];
const WV={kind:3.2,who:2.2,place:2.6,joy:2.2};
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function md(f){if(!f.s)return'Open all year';const p=d=>{const[y,m,q]=d.split('-');return[+y,MO[m-1],+q]},a=p(f.s),b=p(f.e);return`${a[1]} ${a[2]} – ${a[1]===b[1]&&a[0]===b[0]?'':b[1]+' '}${b[2]}, ${b[0]}`}
function rate(f,a){let v=f.s?.2:0;const hit=[],miss=[];let ok=0,all=0;
 for(const k in WV){const p=(a[k]||[]).filter(x=>x!=='any');if(!p.length)continue;all++;const m=p.filter(x=>f.r[x]);v+=WV[k]*(m.length/p.length);if(m.length)ok++;m.forEach(x=>hit.push([LAB(k,x),f.r[x],WV[k]]));p.forEach(x=>{if(!f.r[x])miss.push(LAB(k,x))})}
 const one=k=>a[k]&&a[k][0]!=='any'?a[k][0]:null;
 const been=one('been');if(been){all++;if((been==='first')===!!f.g){ok++;v+=1.8;hit.push(been==='first'?['First trip to Japan','Easy to add to a classic first itinerary',1.6]:['Beyond Tokyo and Kyoto','A reason to see a part of Japan many visitors miss',1.6])}else{v-=been==='first'?.6:1.2;miss.push(been==='first'?'Close to the classic first-trip route':'Beyond the big cities')}}
 const fr=one('from'),tr=one('trip');if(fr&&tr){all++;const B=FROMV[fr],d=km([B[1],B[2]],f.at),w={near:0,mid:1,far:2}[tr],g=Math.abs(band(d)-w),r=Math.max(10,Math.round(d/10)*10);if(!g){ok++;v+=3;hit.push([LAB('trip',tr),d<15?`Right in the ${B[0]} area`:`About ${r} km from ${B[0]} in a straight line`,1.5])}else{v-=g===1?1.2:5;miss.push(LAB('trip',tr))}}
 const car=one('car');if(car==='rail'){all++;if(f.car<2){ok++;v+=f.car?1.5:2.2;hit.push(['Trains and buses only',f.car?'Doable without a car if you plan ahead':'Easy to reach and explore without a car',1.55])}else{v-=3.5;miss.push('Trains and buses only')}}
 const ms=a.season||[];if(ms.length&&ms.length<4){all++;if(inSeason(f,ms,today())){ok++;v+=f.s?1.9:1.7;hit.push([ms.map(m=>LAB('season',m)).join(', '),f.s?md(f):'Open all year, so it fits any dates',1.4])}else{v-=5;miss.push('Your dates')}}
 return{f,v,hit:hit.sort((p,q)=>q[2]-p[2]),miss,ok,all}}
function rank(a){const t=today();return FV.filter(f=>!f.e||f.e>=t).map(f=>rate(f,a)).sort((x,y)=>y.v-x.v)}
