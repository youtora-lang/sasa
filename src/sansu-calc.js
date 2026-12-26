// 計算問題。数を変えて作り、答えは式から計算する（乱数は固定なので、毎回同じ問題になる）
module.exports=add=>{
let s=20261225;const R=(a,b)=>{s=(s*1103515245+12345)%2147483648;return a+Math.floor(s/2147483648*(b-a+1))};
const g=(a,b)=>b?g(b,a%b):a,F=(n,d)=>{const k=g(n,d);return d/k===1?String(n/k):n/k+'/'+d/k};
const irr=(n,d)=>g(n,d)===1,r2=x=>String(Math.round(x*100)/100);
const gen=(part,n,f)=>{const o=[],seen=new Set();let t=0;while(o.length<n){if(++t>5000)throw new Error('作れません '+part);const r=f();if(!r)continue;const[q,c,w,e]=r,u=[...new Set(w.map(String))].filter(x=>x!==String(c)).slice(0,3);if(u.length<3||seen.has(q))continue;seen.add(q);o.push([q,String(c),...u,e])}add('sansu',part,o)};
gen('文字と式',5,()=>{const a=R(3,9)*10,b=R(2,9),x=R(3,9);return[`x×${b}+${a} で、xが${x}のときの値は？`,x*b+a,[x+b+a,x*(b+a),x*b-a>0?x*b-a:x*b+a+10,x*b],`xに${x}をあてはめて、${x}×${b}+${a} を計算する。`]});
gen('文字と式',4,()=>{const b=R(3,9),x=R(4,15);return[`x×${b}=${x*b} のとき、xは？`,x,[x*b-b,x+1,x*b*b,x-1],`${x*b}÷${b}=${x}。`]});
gen('分数×整数、分数÷整数',5,()=>{const d=R(4,12),n=R(1,d-1),k=R(2,8);if(!irr(n,d)||n*k%d===0)return;return[`${n}/${d}×${k} を計算すると？`,F(n*k,d),[F(n,d*k),F(n+k,d),F(n*k,d*k),F(n*k+1,d)],`分子に${k}をかけて ${n*k}/${d}。約分できるときは約分する。`]});
gen('分数×整数、分数÷整数',5,()=>{const d=R(3,9),n=R(2,12),k=R(2,6);if(!irr(n,d))return;return[`${n}/${d}÷${k} を計算すると？`,F(n,d*k),[F(n*k,d),F(d*k,n),F(n+k,d),F(n,d+k)],`分母に${k}をかけて ${n}/${d*k}。約分できるときは約分する。`]});
gen('分数×分数',8,()=>{const a=R(1,8),b=R(2,9),c=R(1,9),d=R(2,10);if(!irr(a,b)||!irr(c,d)||a===b||c===d||a*c%(b*d)===0)return;return[`${a}/${b}×${c}/${d} を計算すると？`,F(a*c,b*d),[F(a*d,b*c),F(a+c,b+d),F(b*d,a*c),F(a*c,b+d)],`(${a}×${c})/(${b}×${d})。${irr(a*c,b*d)?'分母どうし、分子どうしをかける。':'途中で約分すると、計算が楽になる。'}`]});
gen('分数÷分数',8,()=>{const a=R(1,8),b=R(2,9),c=R(1,9),d=R(2,10);if(!irr(a,b)||!irr(c,d)||a===b||a*d===b*c)return;return[`${a}/${b}÷${c}/${d} を計算すると？`,F(a*d,b*c),[F(a*c,b*d),F(b*c,a*d),F(a+d,b+c),F(b*d,a*c)],`わる数の逆数をかける。${a}/${b}×${d}/${c}。`]});
gen('円の面積',5,()=>{const r=R(2,10);return[`半径${r}cmの円の面積は？（円周率3.14）`,r2(r*r*3.14)+'cm²',[r2(r*2*3.14)+'cm²',r2(r*r*4*3.14)+'cm²',r2(r*3.14)+'cm²'],`${r}×${r}×3.14=${r2(r*r*3.14)}。`]});
gen('円の面積',4,()=>{const r=R(3,9);return[`直径${r*2}cmの円の面積は？（円周率3.14）`,r2(r*r*3.14)+'cm²',[r2(r*2*3.14)+'cm²',r2(r*r*4*3.14)+'cm²',r2(r*r*3.14/2)+'cm²'],`半径は${r}cm。${r}×${r}×3.14=${r2(r*r*3.14)}。`]});
gen('立体の体積',5,()=>{const r=R(2,6),h=R(3,10);return[`底面の半径${r}cm、高さ${h}cmの円柱の体積は？`,r2(r*r*3.14*h)+'cm³',[r2(r*2*3.14*h)+'cm³',r2(r*r*3.14*h/2)+'cm³',r2(r*r*3.14*h*2)+'cm³'],`${r}×${r}×3.14×${h}=${r2(r*r*3.14*h)}。`]});
gen('比とその利用',5,()=>{const a=R(2,9),b=R(2,9),k=R(2,8);if(g(a,b)>1||a===b)return;return[`${a*k}:${b*k} を簡単にすると？`,`${a}:${b}`,[`${b}:${a}`,`${a}:${a+b}`,`${a+1}:${b}`,`${a}:${b+1}`],`両方を${k}でわる。`]});
gen('比とその利用',5,()=>{const a=R(2,9),b=R(2,9),k=R(3,9);if(g(a,b)>1||a===b)return;return[`${a}:${b}=${a*k}:x のとき、xは？`,b*k,[a*k+b-a>0?a*k+b-a:b*k+3,b+k,b*k+b,b*k-b],`${a}に${k}をかけると${a*k}なので、${b}×${k}=${b*k}。`]});
gen('比例と反比例',4,()=>{const a=R(3,9),x=R(3,8),y=R(9,15);return[`yがxに比例し、xが${x}のときyは${a*x}。xが${y}のときyは？`,a*y,[a*x+y-x,a*y+a,a*x*y,a*y-x],`決まった数は ${a*x}÷${x}=${a}。${a}×${y}=${a*y}。`]});
gen('比例と反比例',4,()=>{const x=R(2,6),y=R(6,12),z=R(3,12);if(x*y%z||z===x||z===y)return;return[`yがxに反比例し、xが${x}のときyは${y}。xが${z}のときyは？`,x*y/z,[y+z-x,y*z/x%1?y*z:y*z/x,x*y,y+1],`決まった数は ${x}×${y}=${x*y}。${x*y}÷${z}=${x*y/z}。`]});
gen('まとめ：数と計算',6,()=>{const a=R(1,5),b=R(2,8),c=R(1,5),d=R(2,9);if(!irr(a,b)||!irr(c,d)||a>=b||c>=d||b===d)return;const L=b*d/g(b,d);return[`${a}/${b}+${c}/${d} を計算すると？`,F(a*L/b+c*L/d,L),[F(a+c,b+d),F(a*c,b*d),F(a+c,L),F(a*L/b+c*L/d+1,L)],`分母を${L}にそろえてからたす。`]});
gen('まとめ：数と計算',5,()=>{const a=R(12,48)/10,b=R(2,9)/10;return[`${a}×${b} を計算すると？`,r2(a*b),[r2(a*b*10),String(Math.round(a*b*10)/1000),r2(a+b)],`小数点以下のけた数の合計だけ、小数点を左へうつす。`]});
gen('まとめ：変化と関係',5,()=>{const v=R(3,9)*10,t=R(2,6);return[`時速${v}kmで${t}時間進むと、何km？`,v*t+'km',[v+t+'km',v*(t+1)+'km',(v%t?v*t/10:v/t)+'km'],`道のり=速さ×時間。${v}×${t}=${v*t}。`]});
gen('まとめ：変化と関係',5,()=>{const p=R(2,9)*200,k=R(1,4)*10;return[`${p}円の${k}%引きの値段は？`,p*(100-k)/100+'円',[p*k/100+'円',p-k+'円',p*(100+k)/100+'円'],`${p}×(1-${k/100})=${p*(100-k)/100}。`]});
};
