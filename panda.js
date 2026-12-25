'use strict';
/* パンダは CA のオリジナルキャラクターの絵（pal/ の画像）。竹や空はここで描く */
const PALS=['はじまりのパンダ','たけのこパンダ','まなびパンダ','げんきパンダ','おやすみパンダ','うんどうパンダ','おんがくパンダ','おりょうりパンダ','たびパンダ','しぜんパンダ','てづくりパンダ','おしゃべりパンダ','かんがえパンダ','がんばるパンダ','ごほうびパンダ'];
const leafP=(x,y,a,k=1,c='#729153')=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0C7 -8 20 -9 30 0C20 7 7 7 0 0Z" fill="${c}"/>`;
/* 画像は 600×448（表示の単位は 300×224）。足もとが下のはしにそろえてある */
const pic=v=>`<image href="pal/${v%PALS.length+1}.webp" width="300" height="224"/>`;
const panda=(v,label)=>`<svg viewBox="0 0 300 224"${label?` role="img" aria-label="${label}"`:' aria-hidden="true"'}>${pic(v)}</svg>`;
/* 丸い小さな顔。顔の中心の位置を仲間ごとに持つ */
const FACE=[[163,98],[145,132],[147,105],[148,90],[157,108],[145,108],[148,108],[155,104],[150,104],[178,108],[150,112],[107,114],[133,114],[145,112],[158,110]];
const head=v=>{if(v%PALS.length===0)return '<svg viewBox="-14 -14 128 128" aria-hidden="true"><image href="pal/face.svg" y="4" width="100" height="88"/></svg>';const[x,y]=FACE[v%PALS.length];return `<svg viewBox="${x-84} ${y-86} 168 168" aria-hidden="true">${pic(v)}</svg>`};
/* 子パンダ。k は高さ */
const cub=(x,y,k)=>`<image href="pal/cub.webp" x="${x}" y="${y}" width="${k*.73}" height="${k}"/>`;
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
${dots('dh')}${star(26,24,.9,'#FFCC01',-12)}${star(322,34,1.1,'#D42C2E',14)}${n===7?'':star(302,98,.7,'#FFF',-8)}<rect x="-300" y="150" width="960" height="200" fill="#FFF"/>`+
   (n===0?`<ellipse cx="${X}" cy="150" rx="26" ry="8" fill="#61362F"/>`:n===1?shoot(.55):n===2?shoot(1.1):b+lv.map(([y,a])=>leafP(X,150-y*H,a,1.05)).join(''))+
   (n===7?`<svg class="bob" x="-4" y="40" width="150" height="112">${panda(old)}</svg><svg x="106" y="40" width="150" height="112">${panda(v)}</svg>${cub(292,98,54)}`:
    `<svg class="bob" x="30" y="26" width="169" height="126">${panda(v)}</svg>${[1,11].includes(v%PALS.length)?'':cub(174,94,58)}`)+`</svg>`;
}
/* のぼる場面：竹は1問ごとに下へ送る */
const STEP=48;
function climb(){
  let b='',far='';for(let i=-3;i<64;i++)b+=joint(204,190-i*STEP,STEP,22)+(i>0&&i%2?leafP(i%4===1?214:194,190-i*STEP,i%4===1?-28:208,1.3)+leafP(i%4===1?214:194,190-i*STEP,i%4===1?14:166,1):'');
  for(let i=0;i<14;i++)far+=i%4===3?note(60,50-i*62,1.1):star([30,300,96,60][i%4],[30,60,30,40][i%4]-i*62,[1,.8,.7][i%3],['#FFCC01','#FFF','#D42C2E'][i%3],i*17%40-20);
  return `<svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${dots('dc')}<g class="far">${far}<rect x="-300" y="186" width="960" height="400" fill="#FFF"/></g><g class="bb">${b}</g>
<g class="me">${cub(28,100,70)}${['up','miss','joy'].map(p=>`<image class="p-${p}" href="pal/${p}.webp" x="107" y="20" width="118" height="150"/>`).join('')}</g></svg>`;
}
