const LAB=(k,v)=>QV.find(q=>q.k===k).o.find(o=>o[0]===v)[1];
const WV={kind:3.2,who:2.2,place:2.6,joy:2.2};
function rate(f,a){let v=f.s?.2:0;const hit=[],miss=[];let ok=0,all=0;
 for(const k in WV){const p=(a[k]||[]).filter(x=>x!=='any');if(!p.length)continue;all++;const m=p.filter(x=>f.r[x]);v+=WV[k]*(m.length/p.length);if(m.length)ok++;m.forEach(x=>hit.push([LAB(k,x),f.r[x],WV[k]]));p.forEach(x=>{if(!f.r[x])miss.push(LAB(k,x))})}
 const one=k=>a[k]&&a[k][0]!=='any'?a[k][0]:null;
 const been=one('been');if(been){all++;if((been==='first')===!!f.g){ok++;v+=1.8;hit.push(been==='first'?[...M.first,1.6]:[...M.again,1.6])}else{v-=been==='first'?.6:1.2;miss.push(been==='first'?M.firstMiss:M.againMiss)}}
 const fr=one('from'),tr=one('trip');if(fr&&tr){all++;const B=FROMV[fr],d=km([B[1],B[2]],f.at),w={near:0,mid:1,far:2}[tr],g=Math.abs(band(d)-w),r=Math.max(10,Math.round(d/10)*10);if(!g){ok++;v+=3;hit.push([LAB('trip',tr),d<15?M.inCity(B[0]):M.dist(B[0],r),1.5])}else{v-=g===1?1.2:5;miss.push(LAB('trip',tr))}}
 const car=one('car');if(car==='rail'){all++;if(f.car<2){ok++;v+=f.car?1.5:2.2;hit.push([LAB('car','rail'),f.car?M.car1:M.car0,1.55])}else{v-=3.5;miss.push(LAB('car','rail'))}}
 const ms=a.season||[];if(ms.length&&ms.length<4){all++;if(inSeason(f,ms,today())){ok++;v+=f.s?1.9:1.7;hit.push([ms.map(m=>LAB('season',m)).join(M.sep),f.s?md(f):M.year,1.4])}else{v-=5;miss.push(M.dates)}}
 return{f,v,hit:hit.sort((p,q)=>q[2]-p[2]),miss,ok,all}}
function rank(a){const t=today();return FV.filter(f=>!f.e||f.e>=t).map(f=>rate(f,a)).sort((x,y)=>y.v-x.v)}
