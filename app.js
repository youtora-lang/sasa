'use strict';
const $=i=>document.getElementById(i);
const SUBJ={kokugo:'国語',sansu:'算数',eigo:'英語',rika:'理科',shakai:'社会'},SK=Object.keys(SUBJ);
const NAME='sasa',KEY='sasa_state',SECONDS=60,IV=[1,3,7,14,30];

/* ── 保存 ── hist は「問題文から作ったキー」ごとに [回数, 正解数, 間隔, 次に出す日]。
   位置ではなく問題文がキーなので、問題を足しても並べ替えても記録は残る */
const fresh=()=>({v:1,app:NAME,hist:{},days:{},best:0,plays:0,remind:0,time:'19:00',shift:{},part:0,cut:{},slow:false});
let S=fresh();
try{S=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const day=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return day(d)};
const hash=s=>{let a=5381,b=52711;for(const c of s){const k=c.codePointAt(0);a=(a*33^k)>>>0;b=(b*31^k)>>>0}return a.toString(36)+b.toString(36)};
const rnd=a=>a[Math.random()*a.length|0];
const shuf=a=>{a=a.slice();for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ── 出す範囲 ──
   12〜3月は「2学期まで・1月・2月・3月」から1つを選ぶ（混ぜない）。4〜11月は、今習っているあたりを月から決める */
const sm=m=>(m+8)%12,mon=()=>sm(new Date().getMonth()+1);      // 4月=0 … 3月=11
const winter=()=>mon()>=8;
const U={};SK.forEach(s=>U[s]=Q6.filter(x=>x.subject===s).map(x=>({s,unit:x.unit,m:x.m,qs:x.questions.map(q=>({q,s,unit:x.unit,k:hash(s+q.question)}))})));
const ALL=SK.flatMap(s=>U[s].flatMap(u=>u.qs));
const cuts=s=>{const n=U[s].length,v=Array.isArray(S.cut[s])?S.cut[s]:[];let p=0;   // どの月にも1単元は残るよう、順番をそろえる
  return [9,10,11].map((m,k)=>{let i=U[s].findIndex(x=>x.unit===v[k]);if(i<0)i=U[s].findIndex(x=>sm(x.m)>=m);return p=Math.min(n-3+k,Math.max(p+1,i))})};
const PART=['2学期まで','1月','2月','3月'];             // S.part は 1〜4、0 は月に合わせて自動
const autoPart=()=>Math.max(1,mon()-7),part=()=>S.part>=1&&S.part<=4?S.part:autoPart();
function here(s){let i=0;const mo=mon();U[s].forEach((x,n)=>{if(sm(x.m)<=mo)i=n});return Math.max(0,Math.min(U[s].length-1,i+(S.shift[s]||0)))}
const units=s=>{if(!winter())return U[s].slice(0,here(s)+1);const c=[0,...cuts(s),U[s].length],p=part();return U[s].slice(c[p-1],c[p])};
function pool(s){const u=units(s);if(winter())return{now:u.flatMap(x=>x.qs),old:[]};const f=Math.max(0,u.length-3);return{now:u.slice(f).flatMap(x=>x.qs),old:u.slice(0,f).flatMap(x=>x.qs)}}
/* 1分のぼり向き：短くて、長さから正解がわからない問題 */
const quick=x=>{const c=x.q.choices.map(t=>t.length),o=Math.max(...c.slice(1));return x.q.question.length<=52&&Math.max(...c)<=34&&!(c[0]>o*1.4&&c[0]-o>3)};
const unseen=x=>!S.hist[x.k],due=x=>S.hist[x.k]&&S.hist[x.k][3]<=day();
const weak=()=>ALL.filter(x=>{const h=S.hist[x.k];return h&&h[4]});        // h[4]=1：最後にまちがえたまま
let used,lastS;
function draw(only,jump){
  if(only==='weak'){const w=weak().filter(x=>!used.has(x.k));if(!w.length)return null;const x=rnd(w);used.add(x.k);return x}
  const s=only||rnd(SK.filter(k=>k!==lastS)),p=pool(s),f=x=>!used.has(x.k)&&(!jump||quick(x)),all=[...p.now,...p.old];
  const D=all.filter(x=>f(x)&&due(x)),N=p.now.filter(x=>f(x)&&unseen(x)),O=p.old.filter(x=>f(x)&&unseen(x)),r=Math.random();
  const c=(r<.3?[D,N,O]:r<.42?[O,N,D]:[N,r<.7?D:O,O,D]).find(a=>a.length)||all.filter(f);
  if(!c.length)return only?null:(lastS=s,all.length&&used.size<ALL.length?draw(null,false):null);
  const x=rnd(c);used.add(x.k);lastS=s;return x;
}

/* ── パンダの森 ── あそんだ日の数（S.days）から計算するだけ。7日で仲間が1ぴき来る。減ることはない */
const played=()=>Object.keys(S.days).length,pals=()=>1+Math.floor(played()/7);
const stageNow=()=>S.days[day()]?(played()%7||7):played()%7;
const palName=n=>PALS[n%PALS.length];

/* ── 画面 ── */
const left=()=>stageNow()===7?palName(pals()-1)+'です':'あと'+(7-stageNow())+'回で、新しい仲間が来ます';
let at='home';
function show(id){document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id===id));if(at==='home'&&id!=='home')try{history.pushState({},'')}catch(e){}at=id;if(id!=='jg'&&typeof unlock==='function')unlock();if(id==='home')home()}
addEventListener('popstate',()=>{stop();show('home')});
document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>show('home'));
$('logo').innerHTML='<img src="pal/face.svg" width="40" height="35" alt="">';
function home(){
  const done=S.days[day()],n=stageNow();
  $('hero').className='hero'+(done?' done':'');
  $('hero').innerHTML=`<div class="stage">${scene(n,pals()-1)}</div>`+
   (done?`<h2>今日はもうOK</h2><p class="sub">${left()}</p><button class="btn p" id="jump">もう1回のぼる（最高 ${S.best}m）</button>`
    :`<h2>${STAGE[n]}</h2><p class="sub">${S.slow?'8問':'1分'}あそぶと、笹が育ちます</p><button class="btn p" id="jump">${S.slow?'8問のぼり':'1分のぼり'}<svg class="ic"><use href="#i-next"/></svg></button>`);
  $('jump').onclick=()=>start(null);
  $('part').hidden=!winter();$('part').querySelectorAll('button').forEach(b=>{const p=+b.dataset.p,on=p===part();b.className=on?'on':'';b.setAttribute('aria-pressed',on);b.onclick=()=>{S.part=p===autoPart()?0:p;save();home()}});
  const o=(new Date().getDay()+6)%7;let c=0,h='';
  '月火水木金土日'.split('').forEach((w,i)=>{const y=S.days[plus(i-o)];if(y)c++;h+=`<span class="${y?'y ':''}${i===o?'t':''}"><i></i>${w}</span>`});
  $('days').innerHTML=h;$('wk').textContent='今週 '+c+'日';
  const m=pals();$('frn').textContent='仲間 '+m+'ひき';$('mini').innerHTML=Array.from({length:Math.min(5,m)},(_,i)=>head(m-1-i)).join('');
  const w=weak().length;
  $('tiles').innerHTML=SK.map(s=>`<button class="tile" data-s="${s}">${SUBJ[s]}</button>`).join('')+`<button class="tile" data-s="weak"${w?'':' disabled'}>にがて ${w}</button>`;
  $('tiles').querySelectorAll('button').forEach(b=>b.onclick=()=>start(b.dataset.s));
}
$('go-fr').onclick=()=>{const m=pals(),n=Math.max(PALS.length,m);
  $('fg').innerHTML=Array.from({length:n},(_,i)=>i<m?`<div>${panda(i,palName(i))}${palName(i).replace(/パンダ$/,'<wbr>パンダ')}</div>`:`<div class="un2">${panda(i,'まだ来ていないパンダ')}？</div>`).join('');show('zoo')};

/* ── あそぶ ── */
let G=null,tick=0,wait=0;
const stop=()=>{clearInterval(tick);clearTimeout(wait);G=null};
function start(only){
  stop();used=new Set();lastS=null;
  G={only,jump:!only,left:SECONDS*1000,n:0,ok:0,m:0,cmb:0,max:only==='weak'?Math.min(5,weak().length):only?5:S.slow?8:0,run:false};
  $('sky').style.display=only?'none':'';
  $('sky').innerHTML=only?'':climb()+'<div class="cmb" hidden></div>';
  show('play');hud();next();
  let p=performance.now();
  tick=setInterval(()=>{const n=performance.now(),d=Math.min(n-p,300);p=n;if(!G||!G.run||G.max||document.hidden)return;G.left=Math.max(0,G.left-d);hud()},100);
}
function hud(){
  $('tm').firstChild.style.width=(G.max?Math.min(100,G.n/G.max*100):G.left/SECONDS/10)+'%';
  $('hm').textContent=G.jump?G.m+'m':Math.min(G.n+1,G.max)+'/'+G.max;
}
function next(){
  if(!G)return;
  if(G.max?G.n>=G.max:G.left<=0)return finish();
  const x=draw(G.only,G.jump);if(!x)return finish();
  const me=$('sky').querySelector('.me');if(me)me.dataset.p='up';
  G.x=x;hud();$('un').textContent=SUBJ[x.s]+'　'+x.unit;$('q').textContent=x.q.question;$('ex').innerHTML='';$('qz').scrollTop=0;
  $('ch').replaceChildren(...shuf(x.q.choices).map(c=>{const b=document.createElement('button'),s=document.createElement('span');s.textContent=c;b.append(s);b.onclick=()=>pick(b,c);b.dataset.c=c;return b}));
  G.run=true;
}
function mark(b,ok){b.className=ok?'ok':'ng';b.insertAdjacentHTML('beforeend',`<small><svg class="ic"><use href="#i-${ok?'ok':'x'}"/></svg>${ok?'正解':'まちがい'}</small>`)}
function rec(x,ok){
  const h=S.hist[x.k]||[0,0,1,day(),0];h[0]++;if(ok){h[1]++;h[2]=IV[Math.min(h[1]-1,4)];h[4]=0}else{h[2]=1;h[4]=1}
  h[3]=plus(h[2]);S.hist[x.k]=h;save();
}
function pick(b,c){
  if(!G||!G.run)return;G.run=false;
  const ok=c===G.x.q.choices[0],sk=$('sky'),m=sk.querySelector('.me'),cb=sk.querySelector('.cmb');
  $('ch').querySelectorAll('button').forEach(e=>e.onclick=null);mark(b,ok);rec(G.x,ok);G.n++;
  if(m){m.classList.remove('up','no');void m.getBoundingClientRect();m.classList.add(ok?'up':'no')}
  if(ok){
    G.ok++;G.cmb++;G.m+=10+Math.min(G.cmb-1,5)*2;hud();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
    if(G.jump){sk.querySelector('.bb').style.transform=`translateY(${G.ok*STEP}px)`;sk.querySelector('.far').style.transform=`translateY(${G.ok*20}px)`;
      cb.hidden=G.cmb<2;if(G.cmb>1)m.dataset.p='joy';cb.textContent=G.cmb+'れんぞく'}
    wait=setTimeout(next,600);return;  /* 正解は自動で次へ。chiilingo の4択と同じ 0.6秒 */
  }else{
    G.cmb=0;if(cb)cb.hidden=true;if(m)m.dataset.p='miss';
    $('ch').querySelectorAll('button').forEach(e=>{if(e.dataset.c===G.x.q.choices[0])mark(e,true)});
  }
  const d=document.createElement('div');d.className='card ex';d.textContent=G.x.q.explanation;
  const n=document.createElement('button');n.className='btn p';n.textContent='つぎへ';n.onclick=next;
  $('ex').replaceChildren(d,n);n.scrollIntoView({block:'nearest'});
}
$('quit').onclick=()=>{if(G&&G.n)finish();else{stop();show('home')}};
function finish(){
  const g=G;stop();if(!g.n){show('home');return}
  const first=!S.days[day()],best=g.jump&&g.m>S.best;
  S.days[day()]=(S.days[day()]||0)+g.ok;S.plays++;if(best)S.best=g.m;save();
  const n=stageNow(),more=g.only!=='weak'||weak().length;
  $('resb').innerHTML=(g.jump?`<div><p class="sub">今日の高さ</p><div class="big">${g.m}m</div><p>${best&&S.plays>1?'最高記録です':'最高 '+S.best+'m'}　${g.ok}/${g.n}問 正解</p></div>`
     :`<div><p class="sub">${SUBJ[g.only]||'にがて直し'}</p><div class="big">${g.ok}/${g.n}</div><p>問 正解</p></div>`)+
   (first?`<div class="card new">${scene(n,pals()-1)}<h2 style="font-size:1.125rem">${STAGE[n]}</h2><p class="sub">${left()}。今日はここまででOK</p></div>`:'')+
   (first&&!S.remind?`<div class="card rm" id="rm2"></div>`:'')+
   `${more?'<button class="btn p" id="again">もう1回</button>':''}${g.jump?'<button class="btn" id="shr">家族に見せる</button>':''}<button class="btn" id="end">おわる</button><p class="sub" id="shm" role="status"></p>`;
  show('res');$('resb').scrollTop=0;if($('rm2'))remind($('rm2'));
  if($('again'))$('again').onclick=()=>start(g.only);$('end').onclick=()=>show('home');
  if($('shr'))$('shr').onclick=async()=>{
    const t=`${NAME}で${g.m}mのぼったよ（${g.ok}問正解）。こえられる？`,u=site();
    try{if(navigator.share){await navigator.share(u?{text:t,url:u}:{text:t});return}}catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText((t+' '+u).trim());$('shm').textContent='コピーしました。LINEなどに貼ってください'}catch(e){$('shm').textContent=t}
  };
}
const site=()=>/github\.io$/.test(location.hostname)?location.href.split(/[?#]/)[0]:'';

/* ── 忘れないしくみ ── アプリからは通知できないので、スマホのカレンダーに毎日の予定を入れて知らせてもらう */
function remind(el){
  const T=NAME+' 1分のぼり';
  el.innerHTML=`<h2 style="font-size:1rem">明日も思い出せるように</h2><p class="sub">決まった時間に、カレンダーが知らせてくれます。1回入れるだけです。</p><div style="display:flex;gap:8px;margin-top:10px"><input class="fld" type="time" aria-label="お知らせの時間" style="flex:1;min-width:120px"><a class="btn p" style="flex:2;color:inherit;text-decoration:none;font-size:.9375rem" target="_blank" rel="noopener">Googleカレンダー</a></div><button class="btn b ics" style="margin-top:8px;font-size:.9375rem">iPhoneのカレンダーに入れる</button>`;
  if(/Android/.test(navigator.userAgent)){el.querySelector('.ics').remove();el.querySelector('.sub').textContent='決まった時間に、Googleカレンダーが知らせてくれます。開いた画面で「毎日」を確かめて保存してください。'}
  const t=el.querySelector('input'),a=el.querySelector('a');t.value=S.time;
  const st=()=>{const d=plus(1).replace(/-/g,''),[h,m]=S.time.split(':');const e=+m+5>59?h+'59':h+String(+m+5).padStart(2,'0');return[d+'T'+h+m+'00',d+'T'+e+'00']};
  const set=()=>{const[x,y]=st();a.href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(T)+'&dates='+x+'/'+y+'&ctz=Asia/Tokyo&recur='+encodeURIComponent('RRULE:FREQ=DAILY')+'&details='+encodeURIComponent(site())};
  t.onchange=()=>{if(t.value){S.time=t.value;save();set()}};a.onclick=()=>{S.remind=1;save()};set();
  const ics=el.querySelector('.ics');if(ics)ics.onclick=()=>{const[x,y]=st();S.remind=1;save();
    dl(NAME+'.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//sasa//JA','BEGIN:VEVENT','UID:sasa-daily','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+x,'DTEND:'+y,'RRULE:FREQ=DAILY','SUMMARY:'+T,...(site()?['URL:'+site()]:[]),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+T,'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar')};
}
async function dl(n,t,ty){                                // お試し版（claude.ai）では専用の保存機能、公開版ではふつうの保存
  if(window.claude&&claude.use){try{const d=await claude.use('downloads');if(!d)return false;await d.save({filename:n,data:new Blob([t],{type:ty})});return true}catch(e){return false}}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:ty}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return true}

/* ── 設定 ── */
$('go-set').onclick=()=>{
  remind($('remind'));slowT();
  if(winter())hereW(Math.max(0,part()-2));
  else{
    $('here').innerHTML='<h2>今習っているところ</h2><p class="sub">月に合わせて自動で進みます。学校とずれているときだけ直してください。</p>'+SK.map(s=>`<label class="r">${SUBJ[s]}<select class="fld" data-s="${s}">${U[s].map((u,i)=>`<option value="${i}">${u.unit}</option>`).join('')}</select></label>`).join('');
    $('here').querySelectorAll('select').forEach(e=>{const s=e.dataset.s;e.value=here(s);e.onchange=()=>{S.shift[s]=0;S.shift[s]=+e.value-here(s);save()}});
  }
  show('set');
};
function hereW(k){                                      // k=0〜2：1月・2月・3月に習い始める単元
  $('here').innerHTML=`<h2>月ごとの始まり</h2><p class="sub">選んだ月に習い始めるところです。学校とずれているときだけ直してください。</p><div class="seg in" role="group" aria-label="月">${PART.slice(1).map((m,i)=>`<button class="${i===k?'on':''}" aria-pressed="${i===k}">${m}</button>`).join('')}</div>`+
    SK.map(s=>`<label class="r">${SUBJ[s]}<select class="fld" data-s="${s}">${U[s].map((u,i)=>i<=k||i>U[s].length-3+k?'':`<option value="${i}">${u.unit}</option>`).join('')}</select></label>`).join('');
  $('here').querySelectorAll('.seg button').forEach((b,i)=>b.onclick=()=>hereW(i));
  $('here').querySelectorAll('select').forEach(e=>{const s=e.dataset.s;e.value=cuts(s)[k];e.onchange=()=>{
    const c=cuts(s),v=+e.value;c[k]=v;for(let i=k-1;i>=0;i--)c[i]=Math.min(c[i],c[i+1]-1);for(let i=k+1;i<3;i++)c[i]=Math.max(c[i],c[i-1]+1);
    S.cut[s]=c.map(i=>U[s][i].unit);save()}});
}
const slowT=()=>{$('slow').textContent=S.slow?'計らない（8問）':'計る（1分）';$('slow').setAttribute('aria-pressed',S.slow)};
$('slow').onclick=()=>{S.slow=!S.slow;save();slowT()};
$('save').onclick=async()=>{$('iomsg').textContent=await dl(NAME+'-'+day()+'.json',JSON.stringify(S),'application/json')?'保存しました':'保存できませんでした'};
$('load').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const d=JSON.parse(await f.text());if(d.v!==1||d.app!==NAME||typeof d.hist!=='object'||!d.days||typeof d.days!=='object')throw 0;
    try{localStorage.setItem(KEY+'_before',JSON.stringify(S))}catch(x){}
    S=Object.assign(fresh(),d);S.best=+S.best||0;save();$('iomsg').textContent='読み込みました'}
  catch(x){$('iomsg').textContent=NAME+' で保存したファイルではないようです'}
};
home();
if('serviceWorker'in navigator&&/^http/.test(location.protocol)&&!(window.claude&&claude.use))addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
