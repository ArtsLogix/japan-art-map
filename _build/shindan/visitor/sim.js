// 各言語のデータに欠けがないか、英語版と同じ結果になるかを確かめる: node sim.js
const fs=require('fs'),load=L=>{const h=fs.readFileSync(__dirname+'/../../../'+L+'/quiz/index.html','utf8');return new Function(h.slice(h.indexOf('// 設問。'),h.indexOf('// 答え(3軸)'))+';return{QV,FV,rank}')()};
const E=load('en');for(const L of['ko','zh-cn','zh-tw']){const X=load(L);const bad=[];
E.QV.forEach((q,i)=>{if(JSON.stringify(q.o.map(o=>o[0]))!==JSON.stringify(X.QV[i].o.map(o=>o[0])))bad.push(q.k)});
E.FV.forEach((f,i)=>{const g=X.FV[i];if(Object.keys(f.r).sort().join()!==Object.keys(g.r).sort().join()||f.car!==g.car||f.g!==g.g||!!f.c!==!!g.c||!g.way||!g.d)bad.push(f.id+':'+Object.keys(f.r).filter(k=>!g.r[k])+'/'+Object.keys(g.r).filter(k=>!f.r[k]))});
let d=0;for(let n=0;n<5000;n++){const a={};for(const q of E.QV){let p=q.o.map(o=>o[0]).sort(()=>Math.random()-.5).slice(0,q.max==1?1:1+Math.floor(Math.random()*3));if(p.includes('any'))p=['any'];a[q.k]=p}if(E.rank(a)[0].f.id!==X.rank(a)[0].f.id)d++}console.log(L,'欠け',bad,'英語版と違う結果',d)}
