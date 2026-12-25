'use strict';
/* 自学ノート。ヒント（題材と切り口だけ）と、1ページ分の丸写し見本。しくみは avocado と同じ。
   見本は、単元ごとのまとめノート（notes.js）、下の PAGES、問題データから組み立てる「一問一答」の3種類 */
// [分野, 題材, 切り口, 切り口, 切り口]
const HINTS=[
['国語','四字熟語を8個集める','意味をひとことで書く','数字が入るものを集める','自分に合う1つを選ぶ'],
['国語','形の似た漢字くらべ','「拾う」と「捨てる」のように組にする','ちがう部分に色をつける','例文で使い分ける'],
['国語','動物が出てくることわざ','ねこ、馬、さるなどに分ける','意味と使う場面を書く','パンダのことわざを自分で作る'],
['国語','冬の俳句を3つ作る','季語を先に選ぶ','見たものをそのまま書く','いちばん気に入った句の理由を書く'],
['国語','好きな本のすいせん文','心に残った一文をぬき出す','だれにすすめたいか決める','題名のとなりに短い宣伝文句を書く'],
['国語','同じ読みで意味がちがう漢字','「測る・計る・量る」などを選ぶ','使い分けの表を作る','まちがえない覚え方を考える'],
['国語','6年間の思い出ランキング','5つ書き出す','1位の場面をくわしく書く','そのときの気持ちを別の言葉で表す'],
['国語','和語・漢語・外来語','同じ意味の3つを並べる','宿屋、旅館、ホテルのように集める','感じのちがいを書く'],
['算数','円の面積の公式を説明する','円を16等分した図をかく','並べかえた形の横とたてを考える','公式になるまでを順に書く'],
['算数','身のまわりの比','料理のレシピから探す','簡単な比に直す','人数を変えたときの量を出す'],
['算数','まちがえた計算を解き直す','どこでまちがえたか印をつける','正しい途中の式を書く','似た問題を自分で1つ作る'],
['算数','学校やお店のマークの対称','線対称と点対称に分ける','対称の軸をかく','自分のマークをデザインする'],
['算数','何通りあるか調べる','服の組み合わせで考える','樹形図をかく','1つ増えると何通りになるか予想する'],
['算数','家から学校までの速さ','歩いた時間をはかる','地図の縮尺から道のりを出す','時速と分速の両方で表す'],
['算数','家族の1週間のデータ','ねた時間などを表にする','平均値と中央値を出す','気づいたことを2つ書く'],
['英語','自分のしょうかい文を書く','名前、好きなもの、得意なこと','宝物とその理由','中学校でしたいことを1文足す'],
['英語','週末の英語日記','行った所を went to で書く','したことを2つ書く','感想を It was で書く'],
['英語','食べ物の産地を英語で','冷蔵庫から5つ選ぶ','It\'s from で書く','地図に印をつける'],
['英語','なりたい職業の英語','5つ調べる','I want to be で書く','理由を1文そえる'],
['英語','カタカナ語と本当の英語','通じない言葉を探す','正しい言い方を調べる','表にして並べる'],
['理科','月の観察','同じ時こくに3日間見る','形と位置をかく','次の日の形を予想する'],
['理科','家の中のてこを探す','はさみ、せんぬきなど5つ','支点・力点・作用点を書く','なぜ楽になるのか説明する'],
['理科','昨日の夕食はどう消化されるか','通る順に器官を並べる','どこで吸収されるか書く','体の図をかく'],
['理科','電気を何に変えているか','家の電気製品を8つ見る','光・熱・音・動きに分ける','2つに変えるものを探す'],
['理科','パンダの体のひみつ','食べ物と体のつくりを調べる','ほかのクマとくらべる','不思議に思ったことを書く'],
['理科','食べるものをたどる','給食の材料を1つ選ぶ','食物れんさの図にする','最後に何にたどり着くか書く'],
['理科','家でできる節電','つけっぱなしのものを探す','1日の使い方を表にする','できることを3つ決める'],
['社会','歴史人物カード','時代、したこと、ひとこと','同じ時代の人とくらべる','会えたら聞きたいことを書く'],
['社会','信長・秀吉・家康くらべ','したことを表にする','いちばん大きなちがいを書く','自分ならだれに仕えるか考える'],
['社会','錦帯橋を調べる','いつ、だれが作ったか','流されない工夫を図にする','行ったときの感想を足す'],
['社会','戦争と地域のくらし','年表で順番を確かめる','くらしの変化を3つ書く','今の自分のくらしとくらべる'],
['社会','行ってみたい国','場所、首都、言葉','日本とのつながりを1つ','してみたいことの計画'],
['社会','ニュースと憲法','気になるニュースを1つ選ぶ','三つの原則のどれと関係するか','自分の意見を書く'],
['社会','市の税金の使い道','学校、道路、消防などを探す','なかったらどうなるか書く','大切だと思う順に並べる'],
['くらし','パンダのいる動物園調べ','どこにいるか調べる','日本に来た年を年表にする','守るための活動を書く'],
['くらし','冬の料理を作って記録','材料と手順を書く','うまくいった点と失敗','次に変えたいこと'],
['くらし','中学校の準備リスト','楽しみなことを3つ','心配なことを3つ','だれに聞けばよいか書く'],
['くらし','防災リュックの中身','必要なものを10個書く','家にあるものに印をつける','入れる理由を書く'],
['くらし','テスト直しノート','まちがえた問題を3つ選ぶ','原因を1行で書く','次に気をつけることを書く']];
/* 単元によらない見本。t=題名、m=めあて、b=本文（■見出し、=大事な所にマーカー）、one=ひとことのヒント */
const PAGES=[
{s:'国語',t:'数字の入った四字熟語',m:'意味と使い方をいっしょに覚える。',b:['■集めた四字熟語','一石二鳥　=1つのことで2つ得をする','一期一会　=一生に一度の出会い','三日坊主　=あきやすく、長続きしない','四苦八苦　=とても苦労する','七転八起　=何度失敗しても立ち上がる','十人十色　=考えや好みは人それぞれ','千差万別　=種類が多く、みなちがう','■例文を作る','・図書館に行くと、本も読めて静かに勉強もできて一石二鳥だ。','・日記をつけ始めたが、三日坊主で終わった。','・ピザの好みは十人十色だ。','■気づいたこと','・「一」は、少ないことや、たった1回を表す。','・「千」や「万」は、とても多いことを表す。','■今の自分に合うもの','=七転八起'],one:['七転八起が気に入った。','三日坊主にならないようにしたい。','ほかの四字熟語も集めたい。']},
{s:'算数',t:'レシピで比を使う',m:'比を使って、材料の量を計算する。',b:['■ドレッシング','酢と油の比　=3:5','■油を100mLにすると','油は5にあたるので　100÷5　=20','酢は3にあたるので　20×3　=60mL','■全部で160mL作ると','全体は 3+5　=8','酢　160×3/8　=60mL','油　160×5/8　=100mL','■比を簡単にする','40:60　=2:3','0.6:0.8　=3:4','1/2:1/3　=3:2','■比の値','3:5 の比の値　=3/5','■気づいたこと','・全体の量がわかるときは、分数で考えると早い。','・量が変わっても、比が同じなら味は同じ。'],one:['比を使うと、料理の量がわかるのがおもしろい。','家でドレッシングを作ってみたい。','全体から求める方法を、もう一度見直したい。']},
{s:'理科',t:'パンダはなぜ竹を食べるのか',m:'食べ物と体のつくりの関係を調べる。',b:['■基本','すんでいる所　=中国の山の竹林','なかま　=クマのなかま','■食べ物','・食べ物のほとんどが竹や笹。','・1日に10時間以上かけて食べることもある。','■不思議なこと','・クマのなかまなので、体は　=肉食　に近い。','・そのため、竹をあまり消化できない。','・養分が少ないので　=たくさん食べる','■体のひみつ','・手首の骨が出っぱり、指のように使える。','　=竹をしっかりにぎれる','・歯やあごが強く、かたい竹をかみくだける。','■なぜ竹を選んだのか（いくつかの考え）','・竹は一年中あり、取り合いになりにくい。','■食物れんさで考えると','日光 → =竹 → パンダ'],one:['パンダがクマのなかまだと知って驚いた。','手首の骨のことを、絵にしてみたい。','動物園で食べるようすを見てみたい。']},
{s:'社会',t:'錦帯橋のひみつ',m:'岩国の橋の歴史と工夫をまとめる。',b:['■基本','場所　=岩国市の錦川','形　=5つのアーチが連なる木の橋','■歴史','1673年　=岩国藩主の吉川広嘉がかけた','1674年　洪水で流され、すぐにかけ直した。','1950年　台風による洪水で流された。','1953年　もとの形でかけ直された。','■なぜこの形にしたのか','・川に立つ柱を減らすと、水に流されにくい。','・石の台を作り、アーチでつないだ。','■技術','・木を少しずつずらして重ね、アーチを作る。','・かけ直しを重ね、大工の技が受けつがれた。','■そのころの日本','=江戸時代の前半','■今につながること','・古いものを残すには、作り直す技も大切だ。'],one:['何度もかけ直してきたのがすごいと思った。','アーチの下から見てみたい。','岩国の歴史をもっと調べたい。']},
{s:'くらし',t:'食品ロスを減らすには',m:'原因を知り、家でできることを決める。',b:['■食品ロスとは','=まだ食べられるのに、捨てられる食べ物','■家で出る原因','1. 食べ残し','2. 使わないまま期限が切れる','3. 皮などを厚くむきすぎる','■2つの期限','消費期限　=安全に食べられる期限','賞味期限　=おいしく食べられる期限','■できること','・買い物の前に、冷蔵庫を見る。','・すぐ使うものは、たなの手前から取る。','・食べられる量だけ、よそう。','■社会のしくみ','・余った食品を、必要な人へ届ける活動がある。','　=フードバンク','■SDGsとのつながり','・「つくる責任　つかう責任」という目標に関係する。'],one:['賞味期限と消費期限のちがいがわかった。','買い物の前に冷蔵庫を見るようにしたい。','フードバンクのことを調べたい。']},
{s:'くらし',t:'世界のパンダとその仲間',m:'パンダのことを、数字と言葉でまとめる。',b:['■ジャイアントパンダ','すむ所　=中国の山の竹林','体重　=約100kgをこえる','生まれたときの重さ　=100〜200gほど','■レッサーパンダ','すむ所　=ヒマラヤや中国南部の森','体の色　=赤茶色','なかま　=レッサーパンダ科','■同じところ','・どちらも　=竹や笹　を食べる。','・どちらも木登りができる。','■ちがうところ','・ジャイアントパンダは　=クマ科　。','・先に「パンダ」とよばれたのは　=レッサーパンダ','■守るために','・すむ森が分かれたり、減ったりしている。','・竹林を守り、つなぐ活動が行われている。','■英語で','パンダ　=giant panda　　竹　=bamboo'],one:['先にパンダとよばれたのがレッサーパンダで驚いた。','赤ちゃんの小ささを、身近な物とくらべてみたい。','英語でも言えるようになった。']},
{s:'くらし',t:'防災リュックを考える',m:'必要なものを、理由といっしょに選ぶ。',b:['■命を守るもの','水　=1人1日3Lが目安','食べ物　=火を使わずに食べられるもの','いつも飲む薬　=すぐに手に入らないため','■身を守るもの','ライト　=停電に備える','軍手　=ガラスなどでけがをしない','ホイッスル　=居場所を知らせる','■情報と生活','携帯ラジオ　　モバイルバッテリー','簡易トイレ　　タオル　　マスク','■家族で決めておくこと','1. 集まる場所','2. 連絡の方法　=災害用伝言ダイヤル171','3. 家の近くの避難場所','■ポイント','・重すぎると逃げられない。背負って歩いてみる。','・半年に1回、期限と電池を確かめる。'],one:['171を家族にも伝えたい。','家のリュックの中身を見てみたい。','水が思ったより多く必要だとわかった。']}];
/* ── しくみ ── */
let jSub='',jCur=null,jLock=null,jTd=false;
const jNext=(key,n,ok)=>{                                 // 同じものが続かないよう、一巡するまで重ねない
  S[key]=(S[key]||[]).filter(i=>i<n);
  let c=[...Array(n).keys()].filter(i=>ok(i)&&!S[key].includes(i));
  if(!c.length){S[key]=S[key].filter(i=>!ok(i));c=[...Array(n).keys()].filter(ok)}
  const i=rnd(c);S[key].push(i);save();return i;
};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
function hint(){
  const h=HINTS[jNext('jh',HINTS.length,()=>true)],b=$('jgb');$('jgt').textContent='自学ノートのヒント';
  const d=el('div','card jh');d.append(el('p','sub',h[0]),el('h2','',h[1]),el('p','sub','こんな切り口で書けます'));
  const u=el('ul');h.slice(2).forEach(x=>u.append(el('li','',x)));d.append(u);
  const a=el('button','btn p','べつのヒント');a.onclick=hint;b.replaceChildren(d,a);b.scrollTop=0;
}
/* 選択肢がないと答えられない問題は、一問一答に使わない */
const jOK=q=>!/どれ|次の|あてはまる|合うものは|正しい|適切|とは限らない|とは限りません|ものは？$|文は？$|例は？$|行動は？$|のは？$/.test(q.question)&&q.question.length<=56&&q.explanation.length<=60;
const jW=25,jN=s=>Math.max(1,Math.ceil([...s].reduce((n,c)=>n+(c.charCodeAt(0)<256?.55:1),0)/jW));
const jRnd=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const jMix=(a,r)=>{a=a.slice();for(let i=a.length;i-->1;){const k=r()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a};
const UN={};SK.forEach(s=>U[s].forEach((x,i)=>{x.i=i;UN[s+x.unit]=x}));

/* まとめノートの全部：書き下ろしの NB と、「漢字を使おう」などの漢字ノート（問題から作る）。
   NB の確かめ問題は、その単元の問題から2問つける */
NB.forEach((n,i)=>{
  n.sk=n.s;n.s=SUBJ[n.sk];n.x=UN[n.sk+n.u];
  const q=jMix(n.x.qs.filter(y=>jOK(y.q)&&y.q.question.length<=40&&y.q.choices[0].length<=24),jRnd(i+7)).slice(0,2);
  if(q.length)n.b.push(['h','確かめ問題'],...q.map(y=>['q',y.q.question,`[[${y.q.choices[0]}]]`]));
});
const AN=NB.slice();
U.kokugo.filter(x=>/漢字/.test(x.unit)).forEach(x=>{
  const c=(re,n)=>x.qs.map(y=>[y.q.question.match(re),y.q]).filter(([m])=>m).slice(0,n).map(([m,q])=>[m[1],q]),Y=c(/^「(.+)」の読み方は？$/,7),K=c(/^「(.+)」のカタカナを漢字にすると？$/,7),w=K.map(([,q])=>q.choices[0]);
  AN.push({sk:'kokugo',s:'国語',x,t:x.unit+'（読みと書き）',m:'読みを確かめてから、漢字で書く。',b:[['h','読む'],['tb',['漢字','読み'],...Y.map(([a,q])=>[a,`[[${q.choices[0]}]]`])],['h','書く'],['tb',['カタカナの部分','漢字'],...K.map(([a,q])=>[a,`[[${q.choices[0]}]]`])],['mm',...K.slice(0,2).map(([,q])=>q.explanation)]],
    one:[`「${w[0]}」の形を覚えた。`,`「${w[1]}」は、もう一度練習したい。`,`「${w[2]}」を使って文を作ってみたい。`]});
});

/* 一問一答：1つの単元の問題を、1ページ分（約24行）ずつに分ける。分け方はいつも同じ */
const QS=[];
SK.forEach(s=>U[s].forEach(x=>{
  let c=null;const g=[];
  for(const {q} of jMix(x.qs.filter(y=>jOK(y.q)),jRnd(parseInt(hash(x.unit).slice(0,6),36)))){
    const L=[`■${q.question}`,'答え　='+q.choices[0],'・'+q.explanation],w=L.reduce((t,l)=>t+jN(l),0);
    if(!c||c.n+w>24)g.push(c={n:0,k:0,b:[],w:[]});c.b.push(...L);c.n+=w;c.k++;c.w.push(q.choices[0]);
  }
  const ok=g.filter(c=>c.k>=4),nt=AN.find(n=>n.x===x);
  ok.forEach((c,i)=>QS.push({quiz:1,id:s+x.unit+i,x,sk:s,s:SUBJ[s],t:x.unit+(ok.length>1?`（その${i+1}）`:''),m:s==='sansu'?'考え方もいっしょに書いて、解き方を身につける。':s==='eigo'?'声に出しながら、書いて覚える。':'大事なことを、問題と答えの形で覚える。',b:c.b,
    one:[...c.w.filter(t=>/^[一-龥々ァ-ヶー]{3,9}$/.test(t)).slice(0,1).map(t=>`「${t}」が、すぐ言えるようになった。`),...(i%2?[nt.one[2],nt.one[0]]:[nt.one[1],nt.one[2]])]}));
}));
const jIn=n=>!jSub||n===(jSub==='kurashi'?'くらし':SUBJ[jSub]);
/* 習う月。1〜3月は、設定の区切りに合わせる */
const jMo=n=>{const c=cuts(n.sk),i=n.x.i;return i>=c[2]?3:i>=c[1]?2:i>=c[0]?1:n.x.m>=4?n.x.m:12},at4=n=>sm(jMo(n));

/* ── 今日の1ページ ── その年度の3月31日までの平日すべてに、ページを1つずつ割り当てる。4月になると、はじめから組み直す。
   その月のまとめノート → その月の一問一答 → まだ使っていない前の月のページ、の順で埋める。
   はじめの年度（2026/12/25〜）だけは、冬休みと、1〜3月の3日に1回を、2学期までの復習にする */
let PLAN=null,PK='';
function plan(){
  const n=new Date(),sy=n.getFullYear()-(n.getMonth()<3?1:0),k=sy+JSON.stringify(S.cut);if(PLAN&&PK===k)return PLAN;PLAN={};PK=k;
  const first=sy<=2026,mk=a=>a.map(p=>({p,sk:p.sk,o:at4(p)})),N=mk(AN),Q=mk(QS),used=new Set();
  const robin=(a,k)=>{const g=SK.map(s=>a.filter(p=>p.sk===s)),o=[];for(let i=0;g.some(x=>x.length);i++){const l=g[(i+k)%SK.length];if(l.length)o.push(l.shift())}return o};
  const take=a=>{const p=a.find(p=>!used.has(p.p));if(p)used.add(p.p);return p},L=[];
  const f=(a,o)=>robin(a.filter(p=>p.o===o),o);for(let o=0;o<12;o++)L[o]={n:f(N,o),q:f(Q,o)};
  const rev=robin(N.filter(p=>p.o<9),0),revQ=robin(Q.filter(p=>p.o<9),2);let w=0,back=0;const PG=PAGES.map(p=>({p}));
  for(const d=first?new Date(2026,11,25,12):new Date(sy,3,1,12),end=new Date(sy+1,2,31,13);d<=end;d.setDate(d.getDate()+1)){
    if(d.getDay()%6===0)continue;
    const m=d.getMonth()+1,o=sm(m);let p;w++;
    if(first)p=m===12||m===1&&d.getDate()<8||w%3===0?take(rev):null;
    p=p||take(L[o].n)||take(L[o].q);
    for(let b=o-1;b>=0&&!p;b--)p=take(L[b].n)||take(L[b].q);
    p=p||take(first?revQ:[])||take(PG)||(()=>{const a=N.filter(x=>x.o<=o);return a[back++%a.length]})();   // 4月など、まだページが少ない時期は、そのほかの見本とくり返しで補う
    PLAN[day(d)]=p.p;
  }
  return PLAN;
}
const today=()=>plan()[day()]||null;                       // 土日はないので null
function openToday(){jSub='';const p=today();jTd=!!p;if(p){jCur=p;drawPage()}else page()}
function page(){
  const r=Math.random(),w=winter(),lo=w&&part()>1?part()+7:0,hi=w?part()+7:mon();let p=null;jTd=false;   // まだ習っていない月は出さない
  const ok=n=>jIn(n.s)&&at4(n)<=hi,now=n=>w?at4(n)>=lo:at4(n)>=hi-1,nt=AN.map((n,i)=>i).filter(i=>ok(AN[i])),cur=nt.filter(i=>now(AN[i])),qs=QS.map((n,i)=>i).filter(i=>ok(QS[i])&&now(QS[i]));
  if(cur.length&&r<.65)p=AN[jNext('jn',AN.length,i=>cur.includes(i))];
  else if(qs.length&&r<.88)p=QS[jNext('jq',QS.length,i=>qs.includes(i))];
  if(!p){const own=PAGES.map((q,i)=>i).filter(i=>jIn(PAGES[i].s));p=own.length?PAGES[jNext('jp',PAGES.length,i=>own.includes(i))]:AN[jNext('jn',AN.length,i=>nt.includes(i))]}
  jCur=p;drawPage();
}
/* まとめノートの部品。[[ ]] は隠すマーカー */
const jEsc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),
  jT=t=>jEsc(t).replace(/\[\[(.+?)\]\]/g,'<mark role="button" tabindex="0">$1</mark>'),jP=a=>a.map(x=>`<p>${jT(x)}</p>`).join('');
const jBox={pt:['ここがポイント','M12 3l2.6 5.6 6 .7-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.7z'],wn:['まちがえやすい','M12 4l9 16H3zM12 10v4M12 17v.1'],mm:['メモ','M4 20l1-4L16 5l3 3L8 19zM14 7l3 3']};
const jIc=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function jBlocks(b){
  let h=0,q=0;
  return b.map(([k,...a])=>{
    if(k==='h'){h++;q=0;return `<h3><i>${h}</i><span>${jT(a[0])}</span></h3>`}
    if(k==='p')return jP(a);
    if(k==='fig')return `<div class="nfig">${FIG[a[0]]}</div>`;
    if(jBox[k])return `<div class="nbox ${k}"><b>${jIc(jBox[k][1])}${jBox[k][0]}</b>${jP(a)}</div>`;
    if(k==='q')return `<div class="nq"><span>${'①②③'[q++]}</span><div>${jP(a)}</div></div>`;
    if(k==='fl')return `<div class="nfl">${a.map(([t,...l])=>`<div><em>${jT(t)}</em>${jP(l)}</div>`).join(`<span>${jIc('M12 3v17M5 13l7 7 7-7')}</span>`)}</div>`;
    if(k==='st')return `<div class="nst">${a.map(([t,x])=>`<b>${jT(t)}</b><p>${jT(x)}</p>`).join('')}</div>`;
    if(k==='vs')return `<div class="nvs">${a.map(([t,f,...l])=>`<div><b>${jT(t)}</b>${f?FIG[f]:''}${jP(l)}</div>`).join('')}</div>`;
    if(k==='tb'){const n=a[0].length,g=n===2?'2fr 3fr':a[0][0]===''?`72px repeat(${n-1},minmax(0,1fr))`:`repeat(${n},minmax(0,1fr))`;
      return `<div class="ntb" style="grid-template-columns:${g}">${a.map((r,i)=>r.map((c,x)=>`<div class="${x?'':'l'}${i?'':' f l'}">${jT(c)}</div>`).join('')).join('')}</div>`}
    return '';
  }).join('');
}
/* マーカーの所は隠しておき、タップで出し入れする。一問一答の解説（jex）は答えがわかってしまうので、答えといっしょに出す */
const jSet=(m,on)=>{
  m.classList.toggle('on',on);m.setAttribute('aria-pressed',on);m.setAttribute('aria-label',on?m.textContent:'かくれています。タップで表示');
  const x=m.parentNode&&m.parentNode.nextElementSibling;if(x&&x.classList.contains('jex')){x.classList.toggle('on',on);x.setAttribute('aria-hidden',!on)}
};
const jMark=v=>{const m=el('mark','',v);m.setAttribute('role','button');m.tabIndex=0;return m};
function drawPage(){
  const p=jCur,b=$('jgb'),c=el('div','chips');$('jgt').textContent='丸写し見本';
  [['*','今日の1ページ'],['','おまかせ'],...SK.map(s=>[s,SUBJ[s]]),['kurashi','くらし']].forEach(([k,n])=>{if(k==='*'&&!today())return;const on=k==='*'?jTd:!jTd&&k===jSub,x=el('button',on?'on':'',n);x.setAttribute('aria-pressed',on);x.onclick=()=>{if(k==='*')return openToday();jSub=k;page()};c.append(x)});
  // 題材を選ぶ：まとめノート、そのほかの見本の順
  const se=el('select','fld jse');se.setAttribute('aria-label','題材をえらぶ');se.append(new Option('題材をえらぶ',''));
  const grp=(t,L,z)=>{const o=el('optgroup');o.label=t;L.forEach(([q,i])=>o.append(new Option((jSub?'':q.s+'　')+q.t,z+i,false,q===p)));if(o.children.length)se.append(o)},A=AN.map((q,i)=>[q,i]).filter(([q])=>jIn(q.s));
  if(winter())['2学期まで','1月','2月','3月'].forEach((t,k)=>grp(t,A.filter(([q])=>Math.max(8,at4(q))===k+8),'n'));
  else[4,5,6,7,9,10,11,12,1,2,3].forEach(m=>grp(m+'月',A.filter(([q])=>jMo(q)===m),'n'));
  grp('そのほか',PAGES.map((q,i)=>[q,i]).filter(([q])=>jIn(q.s)),'p');
  se.onchange=()=>{const v=se.value;if(v){jCur=(v[0]==='n'?AN:PAGES)[+v.slice(1)];jTd=false;drawPage()}};
  const n=el('div','note'),ln=(cls,t)=>{const e=el('p',cls);
    // 「=」のうしろがマーカー。式の = と区別するため、行頭か空白のあとの = だけを印とみなす。次の全角空白か「 →」の前まで
    const r=/(^|[\s　○])=((?:(?! →)[^　])+)/g;let last=0,m;
    while((m=r.exec(t))){e.append(t.slice(last,m.index+m[1].length),jMark(m[2]));last=r.lastIndex}
    e.append(t.slice(last)||(last?'':'\u00a0'));n.append(e);return e};
  const d=new Date();n.innerHTML=`<div class="nhd"><span>${d.getMonth()+1}月${d.getDate()}日（${'日月火水木金土'[d.getDay()]}）</span><span>${p.s}</span></div><h2><span>${jEsc(p.t)}</span></h2><p>めあて：${jEsc(p.m)}</p>`;
  if(Array.isArray(p.b[0]))n.insertAdjacentHTML('beforeend',jBlocks(p.b));
  else{let k=0;p.b.forEach(x=>{if(x[0]==='■'){const h=el('h3'),i=el('i','',++k);h.append(i,el('span','',x.slice(1)));n.append(h)}else ln(p.quiz&&x[0]==='・'?'jex':'',x)})}
  n.insertAdjacentHTML('beforeend',`<div class="nme">${jIc('M5 4h14v16H5zM8 12l3 3 5-6')}今日のひとこと</div><p>&nbsp;</p>`);
  const pk=el('div','card jpk'),ul=el('ul');p.one.forEach(t=>ul.append(el('li','',t)));   // ひとことはノートには書いておかず、下にヒントとして並べる
  pk.append(el('h2','','ひとことのヒント'),ul,el('p','sub','そのまま写しても、少し変えても大丈夫です。'));
  const ms=[...n.querySelectorAll('mark')],al=el('button','btn ja'),sync=()=>{al.textContent=ms.every(m=>m.classList.contains('on'))?'ぜんぶかくす':'ぜんぶ見せる'};
  const tap=e=>{const l=e.target.closest('p'),k=l?l.querySelectorAll('mark'):[],m=e.target.closest('mark')||(k.length===1?k[0]:null);if(m){jSet(m,!m.classList.contains('on'));sync()}};
  n.onclick=tap;n.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.tagName==='MARK'){e.preventDefault();tap(e)}};
  al.onclick=()=>{const on=!ms.every(m=>m.classList.contains('on'));ms.forEach(m=>jSet(m,on));sync()};ms.forEach(m=>jSet(m,false));sync();
  const a=el('button','btn p','べつの見本');a.onclick=page;
  b.replaceChildren(c,se,el('p','sub jn','黄色をタップすると、言葉が出ます。もう一度タップすると、かくれます。'),al,n,pk,a);b.scrollTop=0;jSnap();
}
/* 図や囲みのあとの文字が罫線に乗るよう、高さを32pxの倍数にそろえる */
function jSnap(){const n=document.querySelector('.note');if(!n||!n.offsetHeight)return;
  for(const e of n.children)if(/^(nbox|ntb|nvs|nfl|nfig|nst)/.test(e.className)){e.style.marginBottom='0px';const g=/nbox/.test(e.className)?0:4,y=e.offsetTop-n.offsetTop+e.offsetHeight+g;e.style.marginBottom=Math.ceil(y/32)*32-y+g+'px'}}
addEventListener('resize',jSnap);if(document.fonts)document.fonts.ready.then(jSnap);
const lock=async()=>{try{jLock=await navigator.wakeLock.request('screen')}catch(e){}},unlock=()=>{if(jLock)jLock.release().catch(()=>{});jLock=null};
$('go-h').onclick=()=>{hint();show('jg')};
$('go-p').onclick=()=>{openToday();show('jg');jSnap();lock()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&at==='jg'&&jCur&&$('jgt').textContent==='丸写し見本')lock()});
