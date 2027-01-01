// 答え(3軸)と種から一枚を描く。外部の作品・画像は使わない
function rng(n){return()=>{n|=0;n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function rgba(h,a){return`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`}
function paint(g,x,y,w,h,s,seed,pal){
 const r=rng(seed*7919+13),[bg,a,b,c]=pal,u=Math.min(w,h);
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);
 g.fillStyle=bg;g.fillRect(0,0,w,h);
 const soft=s[2]<0,S=Math.abs(s[2]);
 const glow=(cx,cy,R,col,al)=>{const q=g.createRadialGradient(cx,cy,0,cx,cy,R);q.addColorStop(0,rgba(col,al));q.addColorStop(.45,rgba(col,al*.55));q.addColorStop(1,rgba(col,0));g.fillStyle=q;g.fillRect(cx-R,cy-R,2*R,2*R)};
 const hatch=(path,col,n)=>{g.save();path();g.clip();g.strokeStyle=rgba(col,.55);g.lineWidth=u*.0035;const k=u*(.03-.012*n);const L=w+h;for(let i=-h;i<L;i+=k){g.beginPath();g.moveTo(i,0);g.lineTo(i+h*.6,h);g.stroke()}g.restore()};
 // 光: 奥の空気
 if(soft){glow(w*(.2+.6*r()),h*(.15+.3*r()),u*(.6+.5*S),a,.35+.45*S);glow(w*r(),h*(.5+.4*r()),u*.6,c,.25+.35*S)}
 // ひとり: 大きな円ひとつ
 const quiet=s[1]>=0,cx=w*(.3+.4*r()),cy=h*(.24+.16*r()),R=u*(.13+.13*Math.max(0,s[1]));
 const disc=()=>{g.beginPath();g.arc(cx,cy,R,0,7)};
 if(quiet){if(soft)glow(cx,cy,R*2.3,a,.7);g.fillStyle=soft?rgba(a,.92):a;disc();g.fill();if(!soft)hatch(disc,b,S)}
 // 場所: 街は柱、土地は稜線
 if(s[0]>=0){const n=4+Math.round(s[0]*5+r()*2);let px=-w*.02;const tot=w*1.04;const ws=[...Array(n)].map(()=>.5+r());const sum=ws.reduce((p,q)=>p+q,0);
  ws.forEach((v,i)=>{const bw=v/sum*tot,bh=h*(.22+.42*r()),col=[b,c,a,b][Math.floor(r()*4)],X=px,Y=h-bh;
   if(soft){const q=g.createLinearGradient(0,Y,0,h);q.addColorStop(0,rgba(col,.12));q.addColorStop(1,rgba(col,.95));g.fillStyle=q}else g.fillStyle=col;
   g.fillRect(X,Y,bw+1,bh);
   if(!soft&&r()<.3+.5*S)hatch(()=>{g.beginPath();g.rect(X,Y,bw,bh)},col==b?a:b,S);
   if(!soft&&r()<.45){g.fillStyle=bg;g.beginPath();const ar=bw*.28;g.arc(X+bw/2,h-bh*.32,ar,Math.PI,0);g.lineTo(X+bw/2+ar,h);g.lineTo(X+bw/2-ar,h);g.fill()}
   px+=bw})
 }else{const n=4+Math.round(-s[0]*4);for(let i=0;i<n;i++){const base=h*(.5+.5*i/n),am=h*(.05+.05*r()),f=1+2*r(),ph=r()*6.3,f2=3+3*r();
   const line=()=>{g.beginPath();g.moveTo(0,h+2);for(let X=0;X<=w+6;X+=6){const t=X/w;g.lineTo(X,base+am*Math.sin(f*t*3.1+ph)+am*.35*Math.sin(f2*t*3.1+ph*2))}g.lineTo(w+6,h+2);g.closePath()};
   const col=[b,c,a][i%3];if(soft){const q=g.createLinearGradient(0,base-am,0,h);q.addColorStop(0,rgba(col,.75));q.addColorStop(1,rgba(col,.15));g.fillStyle=q}else g.fillStyle=col;
   line();g.fill();if(!soft&&i%2==(r()<.5?0:1))hatch(line,col==b?a:b,S)}}
 // みんな: 散らばる人影の点
 if(!quiet){const n=14+Math.round(-s[1]*42);for(let i=0;i<n;i++){const X=w*r(),Y=h*(.1+.84*Math.pow(r(),.8)),q=u*(.012+.028*r()),lum=h=>parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.6+parseInt(h.slice(5,7),16)*.1,lit=[a,c,b].filter(h=>lum(h)>110),col=soft?lit[Math.floor(r()*lit.length)]:[a,c,b,a][Math.floor(r()*4)];
   if(soft)glow(X,Y,q*2.6,col,.9);g.fillStyle=col;g.beginPath();g.arc(X,Y,q*(soft?.55:1),0,7);g.fill()}}
 // 紙の粒
 g.globalAlpha=.05+.05*Math.max(0,s[2]);for(let i=0;i<1400;i++){g.fillStyle=r()<.5?'#000':'#fff';g.fillRect(r()*w,r()*h,u*.003,u*.003)}
 g.restore()}
const FONT='"Zen Kaku Gothic New","Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif';
function wall(g,w,h){g.fillStyle='#dedbd6';g.fillRect(0,0,w,h);const q=g.createRadialGradient(w*.5,h*.2,0,w*.5,h*.3,Math.max(w,h)*.8);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(1,'rgba(90,84,78,.28)');g.fillStyle=q;g.fillRect(0,0,w,h)}
function hang(g,x,y,w,h,s,seed,pal,m){g.save();g.shadowColor='rgba(30,24,20,.42)';g.shadowBlur=m*1.6;g.shadowOffsetY=m*.9;g.fillStyle='#1d1a18';g.fillRect(x-m*.35,y-m*.35,w+m*.7,h+m*.7);g.restore();paint(g,x,y,w,h,s,seed,pal)}
function plate(g,x,y,w,h){g.save();g.shadowColor='rgba(30,24,20,.25)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle='#fbfaf8';g.fillRect(x,y,w,h);g.restore();g.fillStyle='#1d1a18'}
// 名前を1行か2行に収める
function title(g,t,x,y,w,max){let z=max;const set=()=>g.font=`900 ${z}px `+FONT;set();if(g.measureText(t).width<=w){g.fillText(t,x,y);return y}
 let sp=t.includes(' ')?t.indexOf(' ')+1:t.includes('（')?t.indexOf('（'):Math.ceil(t.length/2);
 if(!/[ぁ-んァ-ヶ一-龠]/.test(t)&&t.includes(' ')){const m=t.length/2;sp=[...t].reduce((b,c,i)=>c===' '&&Math.abs(i-m)<Math.abs(b-m)?i+1:b,0)}
 if(t==='森の芸術祭 晴れの国・岡山2027')sp=6;if(t==='国際陶磁器フェスティバル美濃')sp=5;if(t==='SAGA ARTIST FAIR 2027')sp=12;
 const L=[t.slice(0,sp).trim(),t.slice(sp).trim()];while(Math.max(...L.map(l=>g.measureText(l).width))>w){z--;set()}
 g.fillText(L[0],x,y);g.fillText(L[1],x,y+z*1.25);return y+z*1.25}
function fit(g,t,w){while(g.measureText(t).width>w)t=t.slice(0,-2)+'…';return t}
// 共有画像。縦(1080x1350)と、リンクカード用の横(1200x630)
function card(cv,f,likes,next,s,seed,wide){const g=cv.getContext('2d'),pal=PAL[key(s)];cv.width=wide?1200:1080;cv.height=wide?630:1350;const W=cv.width,H=cv.height;wall(g,W,H);g.textBaseline='alphabetic';
 if(wide){hang(g,60,60,440,510,s,seed,pal,22);plate(g,560,84,584,462);g.font='700 25px '+FONT;g.fillText('今年、行くべき芸術祭は',598,146);
  const y=title(g,f.n,596,222,512,54);g.font='700 27px '+FONT;g.fillStyle='#b8442c';let q=27;while(g.measureText(md(f)+'　'+f.p).width>508&&q>16)g.font=`700 ${--q}px `+FONT;g.fillText(md(f)+'　'+f.p,598,y+54);g.fillStyle='#1d1a18';
  g.fillRect(598,452,508,2);g.font='700 22px '+FONT;g.fillText('芸術祭おすすめ診断 2027　JAPAN ART MAP',598,500);return}
 hang(g,120,88,840,560,s,seed,pal,30);plate(g,120,706,840,556);
 g.font='700 30px '+FONT;g.fillText('私が今年、行くべき芸術祭は',164,770);let y=title(g,f.n,161,858,756,76);
 g.fillStyle='#b8442c';g.font='700 32px '+FONT;g.fillText(md(f)+'　'+f.p,164,y+58);g.fillStyle='#1d1a18';y+=92;g.fillRect(164,y,752,2);
 g.font='700 25px '+FONT;g.fillText('決め手',164,y+48);g.font='500 27px '+FONT;likes.slice(0,3).forEach((l,i)=>g.fillText(fit(g,l,610),290,y+48+i*42));
 y+=48+Math.max(1,Math.min(3,likes.length))*42+8;if(next.length){g.font='700 25px '+FONT;g.fillText('次点',164,y);g.font='500 25px '+FONT;g.fillText(fit(g,next[0].n,610),290,y)}
 g.font='700 23px '+FONT;g.fillStyle='#4a443e';g.fillText('芸術祭おすすめ診断 2027　JAPAN ART MAP',120,1312);g.textAlign='right';g.fillText('ArtsLogix',960,1312);g.textAlign='left'}
