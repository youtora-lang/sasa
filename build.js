#!/usr/bin/env node
// src/ の原稿から questions.js を作り、同時に検査する。使い方: node build.js（違反があれば終了コード1）
const fs=require('fs'),path=require('path');
const SUBJ={kokugo:'国語',sansu:'算数',eigo:'英語',rika:'理科',shakai:'社会'},D=[],bad=[],warn=[];
const sm=m=>(m+8)%12;
const mk=(s,u,a)=>{
  if(a.length!==6||a.some(x=>!x.trim()))return bad.push(`${SUBJ[s]} / ${u}: 項目が6つではない: ${a.join('|')}`);
  let[q,c,x,y,z,e]=a.map(t=>t.trim());
  if(/^Y[^A-Za-z]/.test(q))q=`「${q.slice(1)}」の読み方は？`;
  else if(/^K[^A-Za-z]/.test(q))q=`「${q.slice(1)}」のカタカナを漢字にすると？`;
  return{question:q,choices:[c,x,y,z],explanation:e};
};
for(const s in SUBJ){let cur=null;
  for(const l of fs.readFileSync(path.join(__dirname,'src',s+'.txt'),'utf8').split('\n')){
    if(!l.trim())continue;
    const h=l.match(/^# (\d+) (.+)$/);
    if(h){cur={subject:s,unit:h[2].trim(),m:+h[1],questions:[]};D.push(cur);continue}
    const q=mk(s,cur.unit,l.split('|'));if(q&&q.question)cur.questions.push(q);
  }
}
require('./src/sansu-calc.js')((s,part,o)=>{const h=D.filter(d=>d.subject===s&&d.unit.includes(part)&&!(part!==d.unit&&D.some(x=>x.unit===part)));
  if(h.length!==1)throw new Error('単元が1つに決まりません: '+part+' '+h.length);o.forEach(a=>h[0].questions.push(mk(s,h[0].unit,a)))});
// 検査
const seen={},NG=/[^\u0020-\u007E\u00B0\u00B2\u00B3\u00D7\u00F7\u2026\u2192\u3000-\u30FF\u3400-\u9FFF\uFF01-\uFF60]/u;
D.forEach((d,i)=>{const at=SUBJ[d.subject]+' / '+d.unit;
  if(D.findIndex(x=>x.subject===d.subject&&x.unit===d.unit)!==i)bad.push('単元名の重複: '+at);
  if(d.questions.length<6)bad.push(at+': 6問未満');
  if(i&&D[i-1].subject===d.subject&&sm(D[i-1].m)>sm(d.m))bad.push('月の順: '+at);
  d.questions.forEach(q=>{const all=[q.question,...q.choices,q.explanation].join(' '),k=d.subject+q.question;
    if(new Set(q.choices).size!==4)bad.push(at+': 選択肢の重複: '+q.question);
    if(seen[k])bad.push(at+': 問題文の重複: '+q.question);seen[k]=1;
    const m=all.match(NG);if(m)bad.push(at+': 想定外の文字「'+m[0]+'」: '+q.question);
    const L=q.choices.map(c=>[...c].length),o=Math.max(...L.slice(1));if(L[0]>o*1.4&&L[0]-o>3)warn.push(at+': 正解だけ長い: '+q.question+' → '+q.choices.join(' / '));
  })});
for(const s in SUBJ)for(const m of[1,2,3])if(!D.some(d=>d.subject===s&&d.m===m))bad.push(SUBJ[s]+'の'+m+'月に単元がない');
// まとめノート：src/notes-*.txt → notes.js
const FIG=new Function(fs.readFileSync(path.join(__dirname,'figs.js'),'utf8')+';return FIG')(),NT=[];
for(const s in SUBJ){let n=null;
  for(const l of fs.readFileSync(path.join(__dirname,'src','notes-'+s+'.txt'),'utf8').split('\n')){
    if(!l.trim())continue;
    if(l[0]==='@'){const[k,u,t,m]=l.slice(1).split('|'),h=D.filter(d=>d.subject===k&&d.unit.includes(u));
      if(h.length!==1||!m)bad.push('ノートの単元が1つに決まらない: '+l+' '+h.length);
      n={s,u:(h[0]||{}).unit,t,m,b:[],one:[]};NT.push(n);continue}
    const i=l.indexOf(' '),k=l.slice(0,i),v=l.slice(i+1),R=()=>v.split(' // ').map(r=>r.split('|').map(c=>c.trim()));
    if(k==='one')n.one=v.split('/');
    else if(k==='tb'||k==='st'||k==='fl'||k==='vs'){const r=R();
      if(k==='tb'&&r.some(x=>x.length!==r[0].length)||k==='st'&&r.some(x=>x.length!==2)||k==='vs'&&(r.length!==2||r.some(x=>x[1]&&!FIG[x[1]])))bad.push('ノートの表の形: '+n.t+': '+l);n.b.push([k,...r])}
    else if(k==='mm')n.b.push([k,...v.split('/')]);
    else if(['h','p','pt','wn','fig'].includes(k)){if(k==='fig'&&!FIG[v])bad.push('図がない: '+v);n.b.push([k,v])}
    else bad.push('ノートの記号: '+l);
    if((l.match(/\[\[/g)||[]).length!==(l.match(/\]\]/g)||[]).length)bad.push('マーカーの数: '+l);
  }
}
NT.forEach(n=>{if(n.one.length!==3)bad.push('ひとことが3つではない: '+n.t)});
D.forEach(d=>{if(!/漢字/.test(d.unit)&&!NT.some(n=>n.s===d.subject&&n.u===d.unit))bad.push('ノートのない単元: '+d.unit)});
fs.writeFileSync(path.join(__dirname,'notes.js'),'// src/notes-*.txt から build.js で作る。直接編集しない。\nconst NB='+JSON.stringify(NT)+';\n');
fs.writeFileSync(path.join(__dirname,'questions.js'),'// src/ から build.js で作る。直接編集しない。\nvar Q6='+JSON.stringify(D)+';\n');
console.log('単元 '+D.length+' / 問題 '+D.reduce((n,d)=>n+d.questions.length,0)+'　'+Object.keys(SUBJ).map(s=>SUBJ[s]+D.filter(d=>d.subject===s).reduce((n,d)=>n+d.questions.length,0)).join(' '));
if(process.argv.includes('-v'))warn.forEach(w=>console.log('警告 '+w));else if(warn.length)console.log('警告（正解だけ長い）'+warn.length+'件。-v で表示');
bad.forEach(b=>console.log('NG '+b));console.log(bad.length?'結果: '+bad.length+'件の違反':'結果: 全項目パス');process.exit(bad.length?1:0);
