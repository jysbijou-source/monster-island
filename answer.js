// 답하기: 모든 게임이 함께 씀. 되도록 직접 입력(숫자판, 글자 조각)으로, 고르기는 읽을 시간을 준 뒤에 열림
(()=>{
const es=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),mixA=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// 보기를 보지 않아도 답이 하나로 정해지는 문제만 직접 입력
const NEED=/것은|알맞|바르|다음|아닌|어느|까닭|뜻은|때는|사는|좋은|어떤|어떻게|무슨|반대|비슷|나타낸|나온|일은|현상|활동|교류|누구|기분|날씨|빈칸|이 모양|어울|된 것|보기|소리는|____|나오는 낱말|포함하는|뒤에 올|만나면|나는 동물|낳는 동물|않는 곳|퍼지는|나오지 않은|재료는|다\.’는|고랭지|does /;
function plan(x){const a=x.a,q=x.q;
 if(x.in||(/^\d+(\.\d+)?$/.test(a)&&!/어느|될 수 없는|자리 숫자가/.test(q)))return{k:'num'};
 const c=(x.c||[]).filter(v=>v!==a),n=a.match(/^(\d+(?:\.\d+)?) ?([^\d\s/][^\d/]{0,3})$/);
 if(n&&!/어느|것은/.test(q)&&c.every(v=>/^\d/.test(v)&&v.endsWith(n[2])&&/^[\d.]+ ?$/.test(v.slice(0,-n[2].length))))return{k:'num',t:n[1],u:n[2]};
 if(/^[가-힣]+ [가-힣]$/.test(a)&&/뜻과 소리/.test(q))return{k:'tile',t:a.replace(' ',''),o:c.map(v=>v.replace(' ',''))};
 if(/^[가-힣]{2,4} [\u4e00-\u9fff]{2,4}$/.test(a))return{k:'tile',t:a.split(' ')[0],o:c.map(v=>v.split(' ')[0])};
 if(/^[a-zA-Z]{3,9}$/.test(a)&&/영어로 하면|그림에 맞는 영어/.test(q))return{k:'tile',en:1,t:a,o:c.filter(v=>/^[a-zA-Z]+$/.test(v))};
 if(/^[가-힣]{2,6}$/.test(a)&&!NEED.test(q))return{k:'tile',t:a,o:c.filter(v=>/^[가-힣]+$/.test(v))};
 return{k:'pick'}}
let cur=null,streak=0;
// 답을 낸 뒤의 모습
function shown(x,r,lab){const p=plan(x);if(p.k=='pick')return`<div class="ol ${two(x)}">${x.c.map(c=>`<button disabled class="${c===x.a?'y':c===r.v?'n':''}">${lab(c)}</button>`).join('')}</div>`;
 return`<div class="rs ${r.ok?'y':'n'}"><b>${es(r.v)}${es(p.k=='num'?p.u||x.u2||'':'')}</b>${r.ok?'':`<span>정답 ${lab(x.a)}${es(p.k=='num'&&!p.t?x.u2||'':'')}</span>`}</div>`}
const two=x=>Math.max(...x.c.map(c=>c[0]=='#'?1:c.length))<=11?'two':'';
function mount(el,x,{lab=es,beep=()=>{},done}){const p=plan(x);const len=x.q.length+(x.v?.[0]=='text'?String(x.v[1]).length*.7:0)+(p.k=='pick'?x.c.join('').length*.4:0),wait=p.k=='pick'?Math.min(4500,Math.max(1500,900+len*32)):0,t0=performance.now();let fin=0;
 const end=(v,ok)=>{if(fin)return;fin=1;cur=null;const ms=performance.now()-t0,mash=!ok&&ms<(p.k=='pick'?wait+900:Math.min(2500,1200+len*12));streak=mash?streak+1:ok?0:streak;done({v,ok,mash,n:streak,sec:ms/1000})};
 cur={x,p,el,key:null};
 if(p.k=='num'){let v='';const ans=p.t||x.a,u=p.u||x.u2||'',dot=ans.includes('.');el.innerHTML=`<div class="an anum"><div class="dv"><b></b>${es(u)}</div><div class="kp">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="del" class="dl">지움</button>${dot?'<button data-k=".">.</button>':''}<button class="gk ${dot?'g2':''}" data-k="ok">확인</button></div></div>`;const b=el.querySelector('.dv b');
  cur.key=k=>{if(fin||!el.isConnected)return;if(k=='del')v=v.slice(0,-1);else if(k=='ok'){if(!v||v=='.')return;const c=dot?String(+v):v.replace(/^0+(?=\d)/,'');return end(c,c===ans)}else if(k=='.'){if(!dot||v.includes('.'))return;v+=v?'.':'0.'}else if(v.length<9)v+=k;beep(500);b.textContent=v};
  el.firstChild.onclick=e=>{const k=e.target.closest('[data-k]');if(k)cur?.key?.(k.dataset.k)};return}
 if(p.k=='tile'){const T=[...(p.en?p.t.toLowerCase():p.t)],more=mixA([...new Set(p.o.join(p.en?'':'').toLowerCase())].filter(c=>!T.includes(c)&&c.trim())).slice(0,p.en?3:Math.max(3,6-T.length)),t=mixA([...T,...more]);let s=p.en?[t.indexOf(T[0])]:[];const f=s.length;cur.sol=()=>T;
  const dr=()=>{el.innerHTML=`<div class="an tile ${p.en?'en2':''}"><div class="st">${T.map((_,i)=>`<button data-u="${i}" class="${s[i]!=null?'f':''}">${s[i]!=null?es(t[s[i]]):''}</button>`).join('')}</div><div class="bk">${t.map((c,i)=>`<button data-t="${i}" ${s.includes(i)?'disabled':''}>${es(c)}</button>`).join('')}</div><button class="gk" data-ok ${T.every((_,i)=>s[i]!=null)?'':'disabled'}>확인</button></div>`;
   el.firstChild.onclick=e=>{const a=e.target.closest('[data-t]'),u=e.target.closest('[data-u]');if(a&&!a.disabled){let i=0;while(s[i]!=null)i++;if(i>=T.length)return;s[i]=+a.dataset.t;beep(520);dr()}else if(u&&+u.dataset.u>=f){s[+u.dataset.u]=undefined;dr()}else if(e.target.closest('[data-ok]')){const w=T.map((_,i)=>t[s[i]]);if(w.some(c=>c==null))return;end(w.join(''),w.join('')===T.join(''))}}};dr();return}
 el.innerHTML=`<div class="an apick"><div class="ard"><i style="animation-duration:${wait}ms"></i><span>문제를 읽는 시간이에요</span></div><div class="ol ${two(x)}">${x.c.map((c,i)=>`<button data-i="${i}" disabled>${lab(c)}</button>`).join('')}</div></div>`;
 const w=el.firstChild;setTimeout(()=>{if(!w.isConnected||fin)return;w.classList.add('op');w.querySelectorAll('[data-i]').forEach(b=>b.disabled=false)},wait);
 w.onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!b.disabled){const c=x.c[+b.dataset.i];end(c,c===x.a)}}}
// 찍은 뒤에는 이어 하기 단추가 잠깐 잠김
function lock(b,n){if(!b||!n)return;const t=b.textContent;let s=Math.min(8,2+n*2);b.disabled=true;const go=()=>{if(!b.isConnected)return;if(s<=0){b.disabled=false;b.textContent=t;return}b.textContent=`풀이를 읽어요 ${s}`;s--;setTimeout(go,1000)};go()}
addEventListener('keydown',e=>{if(!cur?.key||!cur.el.isConnected||/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=/^[\d.]$/.test(e.key)?e.key:e.key=='Backspace'?'del':e.key=='Enter'&&e.target.tagName!='BUTTON'?'ok':0;if(k){e.preventDefault();cur.key(k)}});
window.Ans={plan,mount,shown,lock,get cur(){return cur}};
})();
