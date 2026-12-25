'use strict';
/* パンダと竹の絵。すべてこのアプリのために描いたもの（既存のキャラクターは使わない）。
   白い体なので、必ず空色か黄色の面に置く */
const PALS=['はじまりのパンダ','マフラーのパンダ','ベレー帽のパンダ','めがねのパンダ','リボンのパンダ','おひるねパンダ','花かざりのパンダ','麦わら帽子のパンダ','ヘッドホンのパンダ','読書パンダ','おにぎりパンダ','ランドセルのパンダ','かさのパンダ','王さまパンダ','レッサーパンダ'];
const K='#2B2320',W='#FFF';
const leafP=(x,y,a,k=1,c='#319F91')=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0C7 -8 20 -9 30 0C20 7 7 7 0 0Z" fill="${c}"/>`;
/* 顔だけ。中心は 60,50 */
function face(v){
  const red=v===14,k=red?'#5E3318':K,w=red?'#C9622F':W,sleep=v===5;
  return `<circle cx="25" cy="24" r="13" fill="${k}"/><circle cx="95" cy="24" r="13" fill="${k}"/>`+(red?`<circle cx="25" cy="25" r="7" fill="${W}"/><circle cx="95" cy="25" r="7" fill="${W}"/>`:'')+
   `<rect x="16" y="16" width="88" height="70" rx="35" fill="${w}"/>`+
   (red?`<ellipse cx="60" cy="69" rx="19" ry="13" fill="${W}"/><ellipse cx="41" cy="40" rx="7" ry="5" fill="${W}"/><ellipse cx="79" cy="40" rx="7" ry="5" fill="${W}"/>`:`<ellipse cx="40" cy="53" rx="9" ry="12" transform="rotate(38 40 53)" fill="${k}"/><ellipse cx="80" cy="53" rx="9" ry="12" transform="rotate(-38 80 53)" fill="${k}"/>`)+
   (sleep?`<path d="M36 53q5 5 9 0M75 53q5 5 9 0" fill="none" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>`:red?`<circle cx="42" cy="53" r="4.5" fill="${K}"/><circle cx="78" cy="53" r="4.5" fill="${K}"/><circle cx="43.5" cy="51.5" r="1.5" fill="${W}"/><circle cx="79.5" cy="51.5" r="1.5" fill="${W}"/>`:`<circle cx="42" cy="51" r="3" fill="${W}"/><circle cx="78" cy="51" r="3" fill="${W}"/>`)+
   `<ellipse cx="60" cy="62" rx="4.5" ry="3.2" fill="${K}"/><path d="M54 68q3 4 6 0q3 4 6 0" fill="none" stroke="${K}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`+
   (red?'':`<ellipse cx="27" cy="67" rx="6" ry="4" fill="#F6B7A0"/><ellipse cx="93" cy="67" rx="6" ry="4" fill="#F6B7A0"/>`);
}
/* 頭につけるもの */
const HEAD={
 0:leafP(60,17,-60,.75)+leafP(60,17,-118,.75),
 2:`<ellipse cx="56" cy="16" rx="31" ry="11" transform="rotate(-8 56 16)" fill="#D94217"/><rect x="52" y="0" width="5" height="9" rx="2.5" fill="#D94217"/>`,
 3:`<g fill="none" stroke="#D94217" stroke-width="3.5"><circle cx="41" cy="52" r="14"/><circle cx="79" cy="52" r="14"/><path d="M55 51q5 -4 10 0"/></g>`,
 4:`<g fill="#D94217"><path d="M92 20L76 10V32ZM92 20L108 10V32Z"/><circle cx="92" cy="21" r="5"/></g>`,
 5:`<path d="M20 34C30 2 78 0 98 30Z" fill="#6E8FD0"/><path d="M58 9C84 -4 112 8 112 26L98 30Z" fill="#6E8FD0"/><circle cx="112" cy="30" r="6" fill="${W}"/>`,
 6:[[30,22],[45,14],[60,11],[75,14],[90,22]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="${i%2?'#EFCD25':'#D94217'}"/><circle cx="${x}" cy="${y}" r="2.6" fill="${W}"/>`).join(''),
 7:`<ellipse cx="60" cy="23" rx="50" ry="9" fill="#E3B23C"/><path d="M34 22C34 -4 86 -4 86 22Z" fill="#EFC75A"/><path d="M34 22C34 18 35 15 36 13H84C85 15 86 18 86 22Z" fill="#D94217"/>`,
 8:`<path d="M18 50C14 -4 106 -4 102 50" fill="none" stroke="#319F91" stroke-width="7"/><rect x="8" y="42" width="15" height="25" rx="7" fill="#319F91"/><rect x="97" y="42" width="15" height="25" rx="7" fill="#319F91"/>`,
 11:`<path d="M30 25C32 2 88 2 90 25Z" fill="#EFCD25"/><rect x="24" y="22" width="72" height="6" rx="3" fill="#D9B51A"/>`,
 13:`<path d="M38 20L34 -4L49 8L60 -8L71 8L86 -4L82 20Z" fill="#EFCD25"/><circle cx="60" cy="11" r="4" fill="#D94217"/>`};
function panda(v,label){
  v%=PALS.length;const red=v===14,k=red?'#5E3318':K,w=red?'#C9622F':W;
  const held={9:`<path d="M34 98L60 104L86 98V122L60 128L34 122Z" fill="#D94217"/><path d="M38 97L60 102L82 97V118L60 123L38 118Z" fill="${W}"/><path d="M60 102V123" stroke="#5E3318" stroke-width="1.5"/>`,
   10:`<path d="M60 92C68 92 80 112 76 117H44C40 112 52 92 60 92Z" fill="${W}" stroke="#B9A878" stroke-width="2.5"/><rect x="53" y="105" width="14" height="12" fill="${K}"/>`}[v]||'';
  return `<svg viewBox="-6 -16 132 158"${label?` role="img" aria-label="${label}"`:' aria-hidden="true"'}>`+
   (v===12?`<path d="M104 104V-2" stroke="#5E3318" stroke-width="4" stroke-linecap="round"/>`:'')+
   (red?`<path d="M88 122C122 122 124 92 112 82" fill="none" stroke="#C9622F" stroke-width="15" stroke-linecap="round"/><path d="M113 104l-14 -7M118 93l-14 -2" stroke="${W}" stroke-width="4"/>`:'')+
   (v===11?`<rect x="22" y="80" width="76" height="46" rx="12" fill="#D94217"/>`:'')+
   `<ellipse cx="60" cy="108" rx="35" ry="29" fill="${red?k:w}"/>`+(red?'':`<path d="M27 98C30 82 90 82 93 98C84 92 36 92 27 98Z" fill="${k}"/>`)+
   `<ellipse cx="37" cy="131" rx="16" ry="10" fill="${k}"/><ellipse cx="83" cy="131" rx="16" ry="10" fill="${k}"/><ellipse cx="35" cy="132" rx="7" ry="4.5" fill="#F6B7A0"/><ellipse cx="85" cy="132" rx="7" ry="4.5" fill="#F6B7A0"/>`+
   held+`<ellipse cx="31" cy="106" rx="9" ry="16" transform="rotate(${held?-38:-14} 31 100)" fill="${k}"/><ellipse cx="89" cy="106" rx="9" ry="16" transform="rotate(${held?38:v===12?-20:14} 89 100)" fill="${k}"/>`+
   (v===11?`<path d="M42 86V108M78 86V108" stroke="#D94217" stroke-width="5" stroke-linecap="round"/>`:'')+
   face(v)+(v===1?`<rect x="28" y="80" width="64" height="13" rx="6.5" fill="#D94217"/><path d="M72 88h14v24h-14z" fill="#D94217"/><path d="M72 104h14" stroke="${W}" stroke-width="3"/>`:'')+(HEAD[v]||'')+
   (v===12?`<path d="M56 6C62 -20 112 -20 122 10C116 5 110 5 105 9C100 4 94 4 89 8C84 3 78 3 73 7C68 3 61 2 56 6Z" fill="#D94217"/>`:'')+`</svg>`;
}
const head=v=>`<svg viewBox="-2 -14 124 116" aria-hidden="true">${face(v%PALS.length)}${HEAD[v%PALS.length]||''}</svg>`;
/* 竹の一ふし。x は中心、y は下のはし、h は長さ */
const joint=(x,y,h,w=16)=>`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="3" fill="#5FB878"/><rect x="${x-w/2+3}" y="${y-h+4}" width="3.5" height="${h-8}" rx="1.7" fill="#A6DDB0"/><rect x="${x-w/2-2}" y="${y-3}" width="${w+4}" height="5" rx="2.5" fill="#319F91"/>`;
/* ホームの場面：左にいちばん新しい仲間、右に育つ竹。n は 0〜7 */
const STAGE=['土の中で ねむっています','たけのこが 出ました','たけのこが のびました','竹に なりました','竹が のびました','葉が 出ました','笹が しげりました','新しいパンダが 来ました'];
function scene(n,v){
  const X=246,shoot=(s)=>`<g transform="translate(${X} 150) scale(${s})"><path d="M-17 0C-16 -26 -6 -44 0 -52C6 -44 16 -26 17 0Z" fill="#8A5A34"/><path d="M-17 0C-12 -14 -2 -20 2 -34C8 -22 6 -8 4 0Z" fill="#A9774A"/><path d="M0 -52C3 -48 6 -43 8 -38H-8C-6 -43 -3 -48 0 -52Z" fill="#5FB878"/></g>`;
  const j=[0,0,0,2,3,3,4,4][n],H=31;let b='';
  for(let i=0;i<j;i++)b+=joint(X,150-i*H,H,17);
  const lv=n===5?[[1,-30],[2,208]]:n>=6?[[1,-25],[1,205],[2,-35],[2,212],[3,-28],[3,208],[3.8,-60],[3.8,240]]:n===4?[[2.7,-50]]:[];
  const old=n===7?Math.max(0,v-1):v;
  return `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${PALS[v%PALS.length]}と竹。${STAGE[n]}">
<circle cx="318" cy="34" r="17" fill="#FDE792"/><path d="M18 46a12 12 0 0 1 22 -6a10 10 0 0 1 17 6a8 8 0 0 1 0 15H22a8 8 0 0 1 -4 -15Z" fill="#FFF"/>
<path d="M-140 150C-60 104 20 118 90 138C170 104 290 110 500 146V170H-140Z" fill="#A6DDB0"/><rect x="-140" y="146" width="640" height="30" fill="#5FB878"/>`+
   (n===0?`<ellipse cx="${X}" cy="150" rx="26" ry="8" fill="#8A5A34"/>`:n===1?shoot(.55):n===2?shoot(1.1):b+lv.map(([y,a])=>leafP(X,150-y*H,a,1.05)).join(''))+
   `<svg x="${n===7?28:78}" y="24" width="108" height="130">${panda(old)}</svg>`+(n===7?`<svg x="128" y="24" width="108" height="130">${panda(v)}</svg>`:'')+`</svg>`;
}
/* のぼる場面：竹は1問ごとに下へ送る */
const STEP=48;
function climb(v){
  let b='',far='';for(let i=-3;i<64;i++)b+=joint(204,190-i*STEP,STEP,22)+(i>0&&i%2?leafP(i%4===1?214:194,190-i*STEP,i%4===1?-28:208,1.3)+leafP(i%4===1?214:194,190-i*STEP,i%4===1?14:166,1):'');
  for(let i=0;i<12;i++)far+=`<path transform="translate(${[20,268,60,290][i%4]} ${40-i*70}) scale(${i%2?1.1:.8})" d="M0 26a12 12 0 0 1 22 -6a10 10 0 0 1 17 6a8 8 0 0 1 0 15H4a8 8 0 0 1 -4 -15Z" fill="#FFF"/>`;
  v%=PALS.length;const k=v===14?'#5E3318':K,w=v===14?'#C9622F':W;
  return `<svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="far">${far}<path d="M-140 190C-40 130 60 150 150 172C240 130 330 142 500 180V400H-140Z" fill="#A6DDB0"/></g><g class="bb">${b}</g>
<g class="me"><ellipse cx="160" cy="132" rx="31" ry="30" fill="${v===14?k:w}"/><path d="M132 118C140 104 180 104 190 118C180 113 142 113 132 118Z" fill="${k}"/><ellipse cx="188" cy="150" rx="25" ry="9.5" transform="rotate(-14 188 150)" fill="${k}"/><g transform="translate(94 26) scale(1.02) rotate(-5 60 50)">${face(v)}${HEAD[v]||''}</g><ellipse cx="193" cy="117" rx="26" ry="9" transform="rotate(-10 193 117)" fill="${k}"/></g></svg>`;
}
