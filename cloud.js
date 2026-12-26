// 게임 화면이 쓰는 저장소(claude.use)를 Firebase로 연결. 가족 계정 하나로 모든 기기가 같은 기록을 봄
(()=>{
const V='https://www.gstatic.com/firebasejs/10.14.1/';let ready;const signed=new Promise(r=>ready=r);
window.claude={use:async n=>{if(n!='db'&&n!='user'||!window.FB)return null;const{uid,db}=await signed;return n=='user'?{id:async()=>uid}:db}};
if(!window.FB)return;
const box=document.createElement('div');box.id='fam';box.hidden=true;box.innerHTML=`<form><h1>가족 로그인</h1><p>기기마다 처음 한 번만 하면 돼요. 부모님이 해 주세요.</p>
<label for="fe">이메일</label><input id="fe" type="email" autocomplete="username" required><label for="fp">비밀번호 (6자 이상)</label><input id="fp" type="password" autocomplete="current-password" minlength="6" required>
<p id="fm" role="status"></p><button class="go" id="fl">로그인</button><button type="button" id="fn">처음이에요, 가족 계정 만들기</button><button type="button" id="fr">비밀번호를 잊었어요</button></form>`;
document.body.append(box);const $=i=>document.getElementById(i),say=t=>$('fm').textContent=t;
const M={'auth/configuration-not-found':'Firebase에서 로그인 설정을 아직 켜지 않았어요.','auth/operation-not-allowed':'Firebase에서 이메일/비밀번호 로그인을 켜 주세요.','auth/invalid-credential':'이메일이나 비밀번호가 달라요.','auth/email-already-in-use':'이미 만든 계정이에요. 로그인을 눌러 주세요.','auth/weak-password':'비밀번호는 6자 이상이어야 해요.','auth/invalid-email':'이메일 주소를 확인해 주세요.','auth/network-request-failed':'인터넷 연결을 확인해 주세요.','auth/too-many-requests':'여러 번 틀렸어요. 조금 뒤에 다시 해 주세요.'};
const err=e=>say(M[e?.code]||'지금은 안 돼요. 잠시 뒤에 다시 해 주세요.'+(e?.code?` (${e.code})`:''));
(async()=>{try{
 const[a,u,f]=await Promise.all(['app','auth','firestore'].map(x=>import(V+`firebase-${x}.js`)));
 const app=a.initializeApp(window.FB),auth=u.getAuth(app),fs=f.getFirestore(app);
 const wrap=uid=>({collection:()=>({doc:d=>{const r=f.doc(fs,'fam',uid,'d',d);return{
   set:v=>f.setDoc(r,{j:JSON.stringify(v),at:f.serverTimestamp()}),
   onSnapshot:(ok,no)=>f.onSnapshot(r,{includeMetadataChanges:true},s=>{if(s.metadata.hasPendingWrites)return;ok({exists:s.exists(),data:()=>JSON.parse(s.data().j),metadata:{fromCache:s.metadata.fromCache}})},no)}}})});
 u.onAuthStateChanged(auth,x=>{box.hidden=!!x;window.famMail=x?.email||'';if(x)ready({uid:x.uid,db:wrap(x.uid)})});
 window.famOut=async()=>{await u.signOut(auth);for(const k of['saehakgi-v1','saehakgi-parent','saehakgi-photo','saehakgi-seen'])localStorage.removeItem(k);location.reload()};
 const go=async f2=>{say('잠깐만요…');try{await f2($('fe').value.trim(),$('fp').value);say('')}catch(e){err(e)}};
 box.firstChild.onsubmit=e=>{e.preventDefault();go((m,p)=>u.signInWithEmailAndPassword(auth,m,p))};
 $('fn').onclick=()=>{if(box.firstChild.reportValidity())go((m,p)=>u.createUserWithEmailAndPassword(auth,m,p))};
 $('fr').onclick=async()=>{const m=$('fe').value.trim();if(!m)return say('이메일을 먼저 적어 주세요.');try{await u.sendPasswordResetEmail(auth,m);say('가입한 이메일이라면 비밀번호를 바꾸는 메일이 도착해요.')}catch(e){err(e)}};
}catch(e){console.error(e)}})();
})();
