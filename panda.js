'use strict';
/* パンダと竹の絵。すべてこのアプリのために描いたもの（既存のキャラクターは使わない）。
   白い体なので、必ず空色か黄色の面に置く */
const PALS=['はじまりのパンダ','マフラーのパンダ','ベレー帽のパンダ','めがねのパンダ','リボンのパンダ','おひるねパンダ','花かざりのパンダ','麦わら帽子のパンダ','ヘッドホンのパンダ','読書パンダ','おにぎりパンダ','ランドセルのパンダ','かさのパンダ','王さまパンダ','レッサーパンダ'];
const K='#231717',W='#FFF';
const leafP=(x,y,a,k=1,c='#729153')=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0C7 -8 20 -9 30 0C20 7 7 7 0 0Z" fill="${c}"/>`;
/* 顔だけ。中心は 60,50 */
function face(v){
  const red=v===14,k=red?'#61362F':K,w=red?'#BD4B15':W,sleep=v===5;
  return `<circle cx="27" cy="24" r="10.5" fill="${k}"/><circle cx="93" cy="24" r="10.5" fill="${k}"/>`+(red?`<circle cx="27" cy="24" r="5.5" fill="${W}"/><circle cx="93" cy="24" r="5.5" fill="${W}"/>`:'')+
   `<path d="M60 17C89 17 109 31 112 53C115 78 91 90 60 90C29 90 5 78 8 53C11 31 31 17 60 17Z" fill="${w}"/>`+
   (red?`<ellipse cx="60" cy="69" rx="19" ry="13" fill="${W}"/><ellipse cx="41" cy="40" rx="7" ry="5" fill="${W}"/><ellipse cx="79" cy="40" rx="7" ry="5" fill="${W}"/>`:`<ellipse cx="40" cy="53" rx="9" ry="12" transform="rotate(38 40 53)" fill="${k}"/><ellipse cx="80" cy="53" rx="9" ry="12" transform="rotate(-38 80 53)" fill="${k}"/>`)+
   (sleep?`<path d="M36 53q5 5 9 0M75 53q5 5 9 0" fill="none" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>`:red?`<circle cx="42" cy="53" r="4.5" fill="${K}"/><circle cx="78" cy="53" r="4.5" fill="${K}"/><circle cx="43.5" cy="51.5" r="1.5" fill="${W}"/><circle cx="79.5" cy="51.5" r="1.5" fill="${W}"/>`:`<circle cx="42" cy="51" r="2.8" fill="${W}"/><circle cx="78" cy="51" r="2.8" fill="${W}"/>`)+
   `<ellipse cx="60" cy="62" rx="4.5" ry="3.2" fill="${K}"/>`+(sleep?`<path d="M54 69q3 4 6 0q3 4 6 0" fill="none" stroke="${K}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M50 70.5Q60 79.5 70 70.5" fill="none" stroke="${K}" stroke-width="2.8" stroke-linecap="round"/>`)+
   (red?'':`<ellipse cx="23" cy="69" rx="7" ry="4.5" fill="#FDD5CB"/><ellipse cx="97" cy="69" rx="7" ry="4.5" fill="#FDD5CB"/>`);
}
/* 頭につけるもの */
const HEAD={
 0:leafP(60,17,-60,.75)+leafP(60,17,-118,.75),
 2:`<ellipse cx="56" cy="16" rx="31" ry="11" transform="rotate(-8 56 16)" fill="#D1322C"/><rect x="52" y="0" width="5" height="9" rx="2.5" fill="#D1322C"/>`,
 3:`<g fill="none" stroke="#D1322C" stroke-width="3.5"><circle cx="41" cy="52" r="14"/><circle cx="79" cy="52" r="14"/><path d="M55 51q5 -4 10 0"/></g>`,
 4:`<g fill="#D1322C"><path d="M92 20L76 10V32ZM92 20L108 10V32Z"/><circle cx="92" cy="21" r="5"/></g>`,
 5:`<path d="M20 34C30 2 78 0 98 30Z" fill="#5A669A"/><path d="M58 9C84 -4 112 8 112 26L98 30Z" fill="#5A669A"/><circle cx="112" cy="30" r="6" fill="${W}"/>`,
 6:[[30,22],[45,14],[60,11],[75,14],[90,22]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="${i%2?'#FDC800':'#D1322C'}"/><circle cx="${x}" cy="${y}" r="2.6" fill="${W}"/>`).join(''),
 7:`<ellipse cx="60" cy="23" rx="50" ry="9" fill="#FFC27B"/><path d="M34 22C34 -4 86 -4 86 22Z" fill="#FFD58C"/><path d="M34 22C34 18 35 15 36 13H84C85 15 86 18 86 22Z" fill="#D1322C"/>`,
 8:`<path d="M13 50C10 -4 110 -4 107 50" fill="none" stroke="#29A293" stroke-width="7"/><rect x="2" y="42" width="15" height="25" rx="7" fill="#29A293"/><rect x="103" y="42" width="15" height="25" rx="7" fill="#29A293"/>`,
 11:`<path d="M30 25C32 2 88 2 90 25Z" fill="#FDC800"/><rect x="24" y="22" width="72" height="6" rx="3" fill="#E7CE1B"/>`,
 13:`<path d="M38 20L34 -4L49 8L60 -8L71 8L86 -4L82 20Z" fill="#FDC800"/><circle cx="60" cy="11" r="4" fill="#D1322C"/>`};
function panda(v,label){
  v%=PALS.length;const red=v===14,k=red?'#61362F':K,w=red?'#BD4B15':W;
  const held={9:`<path d="M34 98L60 104L86 98V122L60 128L34 122Z" fill="#D1322C"/><path d="M38 97L60 102L82 97V118L60 123L38 118Z" fill="${W}"/><path d="M60 102V123" stroke="#61362F" stroke-width="1.5"/>`,
   10:`<path d="M60 92C68 92 80 112 76 117H44C40 112 52 92 60 92Z" fill="${W}" stroke="#B2BAA4" stroke-width="2.5"/><rect x="53" y="105" width="14" height="12" fill="${K}"/>`}[v]||'';
  return `<svg viewBox="-10 -18 146 164"${label?` role="img" aria-label="${label}"`:' aria-hidden="true"'}>`+
   (v===12?`<path d="M104 104V-2" stroke="#61362F" stroke-width="4" stroke-linecap="round"/>`:'')+
   (red?`<path d="M88 122C122 122 124 92 112 82" fill="none" stroke="#BD4B15" stroke-width="15" stroke-linecap="round"/><path d="M113 104l-14 -7M118 93l-14 -2" stroke="${W}" stroke-width="4"/>`:'')+
   (v===11?`<rect x="22" y="80" width="76" height="46" rx="12" fill="#D1322C"/>`:'')+
   `<ellipse cx="60" cy="108" rx="45" ry="33" fill="${red?k:w}"/>`+(red?'':`<path d="M17 100C22 78 98 78 103 100C90 92 30 92 17 100Z" fill="${k}"/>`)+
   `<circle cx="30" cy="131" r="13" fill="${k}"/><circle cx="90" cy="131" r="13" fill="${k}"/><circle cx="29" cy="132" r="6" fill="#FDD5CB"/><circle cx="91" cy="132" r="6" fill="#FDD5CB"/>`+
   held+`<ellipse cx="${held?31:22}" cy="106" rx="10" ry="17" transform="rotate(${held?-38:18} ${held?31:22} 102)" fill="${k}"/><ellipse cx="${held?89:v===12?96:107}" cy="${held||v===5?106:v===12?102:88}" rx="10" ry="${held||v===5?17:19}" transform="rotate(${held?38:v===5?-18:v===12?-24:40} ${held?89:v===12?96:107} ${held||v===5?102:88})" fill="${k}"/>`+
   (v===11?`<path d="M42 86V108M78 86V108" stroke="#D1322C" stroke-width="5" stroke-linecap="round"/>`:'')+
   face(v)+(v===1?`<rect x="28" y="80" width="64" height="13" rx="6.5" fill="#D1322C"/><path d="M72 88h14v24h-14z" fill="#D1322C"/><path d="M72 104h14" stroke="${W}" stroke-width="3"/>`:'')+(HEAD[v]||'')+
   (v===12?`<path d="M56 6C62 -20 112 -20 122 10C116 5 110 5 105 9C100 4 94 4 89 8C84 3 78 3 73 7C68 3 61 2 56 6Z" fill="#D1322C"/>`:'')+`</svg>`;
}
/* 子パンダ：たけのこの帽子が目印。v がレッサーパンダのときも同じ子 */
const cub=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="60" cy="106" rx="36" ry="28" fill="${W}"/><path d="M25 98C32 80 88 80 95 98C84 92 36 92 25 98Z" fill="${K}"/><circle cx="36" cy="128" r="12" fill="${K}"/><circle cx="84" cy="128" r="12" fill="${K}"/><ellipse cx="22" cy="92" rx="9" ry="17" transform="rotate(-42 22 92)" fill="${K}"/><ellipse cx="98" cy="92" rx="9" ry="17" transform="rotate(42 98 92)" fill="${K}"/>${face(0)}<path d="M38 20C42 2 54 -14 60 -20C66 -14 78 2 82 20Q60 27 38 20Z" fill="#915948"/><path d="M46 22C48 8 57 0 61 -8C68 2 68 14 66 23Q56 24 46 22Z" fill="#FFC27B"/><path d="M60 -20C64 -15 68 -10 71 -4Q60 0 49 -4C52 -10 56 -15 60 -20Z" fill="#AECE6D"/></g>`;
const head=v=>`<svg viewBox="-2 -14 124 116" aria-hidden="true">${face(v%PALS.length)}${HEAD[v%PALS.length]||''}</svg>`;
/* 竹の一ふし。x は中心、y は下のはし、h は長さ */
const joint=(x,y,h,w=16)=>`<rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="3" fill="#AECE6D"/><rect x="${x-w/2+3}" y="${y-h+4}" width="3.5" height="${h-8}" rx="1.7" fill="#C8E69C"/><rect x="${x-w/2-2}" y="${y-3}" width="${w+4}" height="5" rx="2.5" fill="#729153"/>`;
/* 空のもよう：うすい水玉と、少しの星と音符だけ。かざりはこれ以上ふやさない */
const dots=id=>`<defs><pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.8" fill="#A5D5ED"/><circle cx="10.5" cy="10.5" r="1.8" fill="#A5D5ED"/></pattern></defs><rect x="-300" y="-300" width="960" height="800" fill="url(#${id})"/>`;
const star=(x,y,s,c,a=0)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 -10L2.9 -3.6L9.500 -3.1L4.500 1.400L6 8.100L0 4.500L-6 8.100L-4.500 1.400L-9.500 -3.1L-2.900 -3.6Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const note=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#FFF"><ellipse cx="0" cy="12" rx="5" ry="3.800" transform="rotate(-20 0 12)"/><path d="M3 12V-8Q11 -6 11 3" fill="none" stroke="#FFF" stroke-width="2.600" stroke-linecap="round"/></g>`;
/* ホームの場面：左にいちばん新しい仲間、右に育つ竹。n は 0〜7 */
const STAGE=['土の中で ねむっています','たけのこが 出ました','たけのこが のびました','竹に なりました','竹が のびました','葉が 出ました','笹が しげりました','新しいパンダが 来ました'];
function scene(n,v){
  const X=246,shoot=(s)=>`<g transform="translate(${X} 150) scale(${s})"><path d="M-17 0C-16 -26 -6 -44 0 -52C6 -44 16 -26 17 0Z" fill="#61362F"/><path d="M-17 0C-12 -14 -2 -20 2 -34C8 -22 6 -8 4 0Z" fill="#915948"/><path d="M0 -52C3 -48 6 -43 8 -38H-8C-6 -43 -3 -48 0 -52Z" fill="#AECE6D"/></g>`;
  const j=[0,0,0,2,3,3,4,4][n],H=31;let b='';
  for(let i=0;i<j;i++)b+=joint(X,150-i*H,H,17);
  const lv=n===5?[[1,-30],[2,208]]:n>=6?[[1,-25],[1,205],[2,-35],[2,212],[3,-28],[3,208],[3.8,-60],[3.8,240]]:n===4?[[2.7,-50]]:[];
  const old=n===7?Math.max(0,v-1):v;
  return `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${PALS[v%PALS.length]}と竹。${STAGE[n]}">
${dots('dh')}${star(30,44,1,'#FFCC01',-12)}${star(322,34,1.1,'#D42C2E',14)}${n===7?'':star(302,98,.7,'#FFF',-8)}${note(n===7?345:58,n===7?70:92,.9)}<rect x="-300" y="150" width="960" height="200" fill="#FFF"/>`+
   (n===0?`<ellipse cx="${X}" cy="150" rx="26" ry="8" fill="#61362F"/>`:n===1?shoot(.55):n===2?shoot(1.1):b+lv.map(([y,a])=>leafP(X,150-y*H,a,1.05)).join(''))+
   `<svg class="bob" x="${n===7?28:78}" y="24" width="108" height="130">${panda(old)}</svg>`+(n===7?`<svg x="128" y="24" width="108" height="130">${panda(v)}</svg>`:'')+(n===7?cub(286,96,.38):cub(176,93,.4))+`</svg>`;
}
/* のぼる場面：竹は1問ごとに下へ送る */
const STEP=48;
function climb(v){
  let b='',far='';for(let i=-3;i<64;i++)b+=joint(204,190-i*STEP,STEP,22)+(i>0&&i%2?leafP(i%4===1?214:194,190-i*STEP,i%4===1?-28:208,1.3)+leafP(i%4===1?214:194,190-i*STEP,i%4===1?14:166,1):'');
  for(let i=0;i<14;i++)far+=i%4===3?note(60,50-i*62,1.1):star([44,300,96,60][i%4],[46,60,30,40][i%4]-i*62,[1,.8,.7][i%3],['#FFCC01','#FFF','#D42C2E'][i%3],i*17%40-20);
  v%=PALS.length;const k=v===14?'#61362F':K,w=v===14?'#BD4B15':W;
  return `<svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${dots('dc')}<g class="far">${far}<rect x="-300" y="186" width="960" height="400" fill="#FFF"/></g><g class="bb">${b}</g>
<g class="me">${cub(60,84,.48)}<ellipse cx="160" cy="132" rx="37" ry="33" fill="${v===14?k:w}"/><path d="M125 120C134 98 186 98 196 120C182 111 140 111 125 120Z" fill="${k}"/><ellipse cx="188" cy="150" rx="25" ry="9.5" transform="rotate(-14 188 150)" fill="${k}"/><g transform="translate(94 26) scale(1.02) rotate(-5 60 50)">${face(v)}${HEAD[v]||''}</g><ellipse cx="193" cy="117" rx="26" ry="9" transform="rotate(-10 193 117)" fill="${k}"/></g></svg>`;
}
