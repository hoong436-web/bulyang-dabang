const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const dbConfig=window.BULYANG_SUPABASE||null;
let supa=null;
if(dbConfig?.url&&dbConfig?.anonKey&&window.supabase?.createClient){try{supa=window.supabase.createClient(dbConfig.url,dbConfig.anonKey)}catch(e){console.warn('Supabase config error',e)}}
const local={get(k){try{return JSON.parse(localStorage.getItem('bd-'+k)||'null')}catch{return null}},set(k,v){localStorage.setItem('bd-'+k,JSON.stringify(v))},remove(k){localStorage.removeItem('bd-'+k)}};
let current=local.get('session')||null, currentAuth=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function showLCD(value='----',label='READY · 1998'){
 const screen=$('#pagerLCD');
 const caption=$('#pagerLCDLabel');
 if(screen)screen.textContent=String(value??'----').slice(0,4);
 if(caption)caption.textContent=String(label??'READY · 1998');
}

const tabs=$$('.tab');
function showTab(id){tabs.forEach(t=>t.classList.toggle('active',t.id===id));$$('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));$$('.navgroup').forEach(g=>g.classList.remove('open'));$('#nav').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});if(id==='inbox')renderInbox();}
$$('[data-tab]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
$$('.navtop').forEach(b=>b.addEventListener('click',()=>{const group=b.closest('.navgroup');if(innerWidth<=820){$$('.navgroup').forEach(g=>{if(g!==group)g.classList.remove('open')});group.classList.toggle('open')}else{ $$('.navgroup').forEach(g=>{if(g!==group)g.classList.remove('open')});group.classList.toggle('open')}}));
$('#navToggle').onclick=()=>$('#nav').classList.toggle('open');
document.addEventListener('click',e=>{if(!e.target.closest('.navgroup'))$$('.navgroup').forEach(g=>g.classList.remove('open'))});

const menuData={
 coffee:[['불량커피','1,500원'],['냉커피','2,000원'],['밀크커피','2,000원'],['모카커피','2,500원']],
 tea:[['쌍화차','2,500원'],['계란 노른자 쌍화차','3,000원'],['율무차','1,500원'],['유자차','2,000원'],['생강차','2,000원'],['홍차','1,500원']],
 drink:[['우유','1,500원'],['코코아','2,000원'],['오렌지주스','2,000원'],['토마토주스','2,000원']],
 snack:[['토스트','2,000원'],['계란 토스트','2,500원'],['모닝 세트','3,000원']]
};
function renderMenu(cat='coffee'){$('#menuList').innerHTML=menuData[cat].map(([n,p])=>`<div class="menuItem"><span>${n}</span><b>${p}</b></div>`).join('')}
renderMenu();$$('[data-category]').forEach(b=>b.onclick=()=>{$$('[data-category]').forEach(x=>x.classList.toggle('selected',x===b));renderMenu(b.dataset.category)});

const tracks={1:{title:'강남의 순정',src:'assets/bgm-1.mp3',cover:'assets/album-1.webp',no:'VOL. 01 · C-001'},2:{title:'홍콩행 편도표',src:'assets/bgm-2.mp3',cover:'assets/album-2.webp',no:'VOL. 02 · C-002'},3:{title:'그대에게 삐삐를',src:'assets/bgm-3.mp3',cover:'assets/album-3.webp',no:'VOL. 03 · C-003'}};
const audio=$('#audio');audio.volume=.75;let selectedTrack=1, tapeInserted=true;
function setTrack(n,autoplay=false){selectedTrack=Number(n);const t=tracks[selectedTrack];audio.src=t.src;$('#track').value=String(selectedTrack);$('#albumCover').src=t.cover;$('#albumTitle').textContent=t.title;$('#albumNo').textContent='BULYANG DABANG · '+t.no;$('#deckTrack').textContent=String(selectedTrack).padStart(2,'0')+' · '+t.title;$('#deckStatus').textContent='TAPE READY';if(autoplay)audio.play().then(()=>{tapeInserted=true;updatePlayer()}).catch(()=>{});updatePlayer()}
function updatePlayer(){const playing=!audio.paused;$('#play').textContent=playing?'Ⅱ':'▶';$('#miniState').textContent=playing?'PLAYING':'STOP';$('#deckPlay').textContent=playing?'Ⅱ 일시정지':'▶ 재생';$('#deckStatus').textContent=playing?'PLAYING · SIDE A':(tapeInserted?'TAPE READY':'TAPE EJECTED');$('#playState').textContent=playing?'PLAYING':'STOP';$('#cassetteImage').classList.toggle('spinning',playing)}
$('#track').onchange=e=>{setTrack(e.target.value,true);$('#insertSound').currentTime=0;$('#insertSound').play().catch(()=>{})};
$('#play').onclick=()=>togglePlay();$('#deckPlay').onclick=()=>togglePlay();
function togglePlay(){if(audio.paused){if(!audio.src)setTrack(selectedTrack);tapeInserted=true;audio.play().then(()=>{updatePlayer();$('#insertSound').currentTime=0;$('#insertSound').play().catch(()=>{})}).catch(()=>$('#deckStatus').textContent='재생 파일을 확인하세요')}else{audio.pause();updatePlayer()}}
$('#deckStop').onclick=()=>{audio.pause();audio.currentTime=0;updatePlayer()};
$('#ejectTape').onclick=()=>{audio.pause();audio.currentTime=0;tapeInserted=false;updatePlayer()};
function nextTrack(dir){let n=selectedTrack+dir;if(n<1)n=3;if(n>3)n=1;setTrack(n,true);$('#insertSound').currentTime=0;$('#insertSound').play().catch(()=>{})}
$('#deckPrev').onclick=()=>nextTrack(-1);$('#deckNext').onclick=()=>nextTrack(1);
$$('[data-album]').forEach(b=>b.onclick=()=>{setTrack(b.dataset.album,false);tapeInserted=true;$('#insertSound').currentTime=0;$('#insertSound').play().catch(()=>{});$('#cassette').scrollIntoView({behavior:'smooth'})});
$('#volume').oninput=e=>audio.volume=Number(e.target.value);
$('#seek').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(e.target.value)/100};
audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.duration)&&audio.duration>0){$('#seek').value=audio.currentTime/audio.duration*100;const f=n=>String(Math.floor(n)).padStart(2,'0');$('#deckTime').textContent=`${f(audio.currentTime/60)}:${f(audio.currentTime%60)} / ${f(audio.duration/60)}:${f(audio.duration%60)}`}});
audio.addEventListener('play',updatePlayer);audio.addEventListener('pause',updatePlayer);audio.addEventListener('ended',updatePlayer);setTrack(1);

function users(){return local.get('users')||[]}
function uniquePager(){const taken=users().map(u=>u.pager);for(let i=0;i<9000;i++){let n=String(1000+Math.floor(Math.random()*9000));if(!taken.includes(n)&&!['1004','1212','7942','8282'].includes(n))return n}return String(Date.now()).slice(-4)}
function setSession(u){current=u;local.set('session',u);updateAccount();renderInbox();refreshSharedGraffiti();['public','owner','manager'].forEach(renderDrawings)}
function updateAccount(){const pager=current?.pager||'로그인 후 발급';const nf=$('#nicknameForm');if(nf){nf.hidden=!current;$('#nicknameInput').value=current?.name||'';}$('#myPager').textContent=pager;$('#myPagerAccount').textContent=pager;$('#pagerUser').textContent=current?`${current.name}님, 불량다방 삐삐가 개통되었습니다.`:'아직 로그인하지 않았습니다.';showLCD(current?.pager||'----',current?'MY PAGER':'READY · 1998')}
function showGate(){if(!current&&!sessionStorage.getItem('bd-gate-dismissed'))$('#signupGate').classList.add('show')}
function closeGate(){ $('#signupGate').classList.remove('show');sessionStorage.setItem('bd-gate-dismissed','1')}
function localSignup(name,pass){let all=users();if(all.some(u=>u.name.toLowerCase()===name.toLowerCase()))throw Error('이미 사용 중인 이름입니다.');let u={id:'local-'+Date.now(),name,pass,pager:uniquePager(),created:new Date().toISOString()};local.set('users',[...all,u]);setSession(u);return u}
function localLogin(name,pass){let u=users().find(x=>x.name.toLowerCase()===name.toLowerCase()&&x.pass===pass);if(!u)throw Error('이름 또는 비밀번호를 확인하세요.');setSession(u);return u}
function requireSupabase(){if(!supa)throw Error('Supabase 연결을 확인할 수 없습니다. supabase/config.js의 URL과 Publishable key, GitHub Pages 배포 상태를 확인하세요.')}
function validEmail(email){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email||'').trim())}
async function ensureProfile(user,preferredName=''){
  const {data:existing,error:readError}=await supa.from('profiles').select('id,display_name,pager_no').eq('id',user.id).maybeSingle();
  if(readError)throw readError;
  if(existing)return existing;
  const displayName=String(preferredName||user.user_metadata?.display_name||user.email?.split('@')[0]||'손님').trim();
  if(!displayName||displayName.length>18)throw Error('이름은 1~18자로 입력하세요.');
  for(let attempt=0;attempt<8;attempt++){
    let pager=String(1000+Math.floor(Math.random()*9000));
    if(['1004','1212','7942','8282'].includes(pager))continue;
    const {data:created,error}=await supa.from('profiles').insert({id:user.id,display_name:displayName,pager_no:pager}).select('id,display_name,pager_no').single();
    if(!error)return created;
    if(error.code==='23505'&&/display_name|profiles_display_name/i.test(error.message))throw Error('이미 사용 중인 이름입니다. 다른 별명을 입력하세요.');
    if(error.code!=='23505')throw error;
  }
  throw Error('삐삐 번호 발급에 실패했습니다. 잠시 후 다시 시도하세요.');
}
async function signup(name,email,pass){
  requireSupabase();
  name=String(name||'').trim();email=String(email||'').trim().toLowerCase();
  if(!name||name.length>18)throw Error('이름은 1~18자로 입력하세요.');
  if(!validEmail(email))throw Error('올바른 이메일 주소를 입력하세요.');
  if(pass.length<6)throw Error('비밀번호는 6자 이상이어야 합니다.');
  const {data,error}=await supa.auth.signUp({email,password:pass,options:{data:{display_name:name}}});
  if(error){
    if(/already registered|already been registered|user exists/i.test(error.message))throw Error('이미 가입된 이메일입니다. 로그인해 주세요.');
    throw error;
  }
  if(!data.user)throw Error('회원 등록 응답이 없습니다.');
  if(!data.session)return {confirmationRequired:true,email};
  currentAuth=data.user;
  const profile=await ensureProfile(data.user,name);
  setSession({id:profile.id,name:profile.display_name,pager:profile.pager_no});
  return current;
}
async function login(email,pass){
  requireSupabase();
  email=String(email||'').trim().toLowerCase();
  if(!validEmail(email))throw Error('올바른 이메일 주소를 입력하세요.');
  const {data,error}=await supa.auth.signInWithPassword({email,password:pass});
  if(error)throw Error(/email not confirmed/i.test(error.message)?'이메일 인증이 아직 완료되지 않았습니다. 받은 편지함에서 인증 링크를 눌러주세요.':error.message);
  currentAuth=data.user;
  const profile=await ensureProfile(data.user);
  setSession({id:profile.id,name:profile.display_name,pager:profile.pager_no});
  return current;
}
$('#signup').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{const result=await signup($('#signupName').value,$('#signupEmail').value,$('#signupPass').value);if(result.confirmationRequired){$('#signupStatus').textContent=`${result.email}로 인증 메일을 보냈습니다. 메일의 인증 링크를 누른 뒤 로그인하세요.`;return}$('#signupStatus').textContent=`가입 완료 · 삐삐 번호 ${result.pager}`;$('#pagerSound').play().catch(()=>{});closeGate()}catch(err){$('#signupStatus').textContent=err.message}finally{b.disabled=false}};
$('#login').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{await login($('#loginEmail').value,$('#loginPass').value);$('#loginStatus').textContent='로그인했습니다.';closeGate()}catch(err){$('#loginStatus').textContent=err.message}finally{b.disabled=false}};
$('#gateSignup').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{const result=await signup($('#gateName').value,$('#gateEmail').value,$('#gatePass').value);if(result.confirmationRequired){$('#gateStatus').textContent=`${result.email}로 인증 메일을 보냈습니다. 메일의 인증 링크를 누른 뒤 로그인하세요.`;return}$('#gateStatus').textContent=`환영합니다. 삐삐 번호 ${result.pager}가 발급되었습니다.`;$('#pagerSound').play().catch(()=>{});setTimeout(closeGate,800)}catch(err){$('#gateStatus').textContent=err.message}finally{b.disabled=false}};
$('#gateClose').onclick=closeGate;$('#guestEnter').onclick=closeGate;$('#gateLogin').onclick=()=>{closeGate();showTab('account');$('#loginEmail').focus()};
$('#nicknameForm').onsubmit=async e=>{
 e.preventDefault();
 const button=e.submitter,status=$('#nicknameStatus');
 const name=String($('#nicknameInput').value||'').trim();
 if(!current?.id||String(current.id).startsWith('local-')){status.textContent='Supabase 회원으로 로그인해야 닉네임을 변경할 수 있습니다.';return}
 if(!name||name.length>18){status.textContent='닉네임은 1~18자로 입력하세요.';return}
 button.disabled=true;status.textContent='변경 중입니다.';
 try{
  const {data:authData,error:authError}=await supa.auth.getUser();
  if(authError||!authData?.user||authData.user.id!==current.id)throw Error('로그인 세션을 확인할 수 없습니다. 다시 로그인해 주세요.');
  const {data,error}=await supa.from('profiles').update({display_name:name}).eq('id',authData.user.id).select('id,display_name,pager_no').single();
  if(error){if(error.code==='23505')throw Error('이미 사용 중인 닉네임입니다. 다른 이름을 입력하세요.');throw error}
  current={...current,name:data.display_name,pager:data.pager_no};
  local.set('session',current);updateAccount();renderInbox();
  status.textContent='닉네임이 변경되었습니다.';
 }catch(err){status.textContent=err.message||'닉네임 변경에 실패했습니다.'}
 finally{button.disabled=false}
};
$('#logout').onclick=async()=>{if(supa)await supa.auth.signOut();current=null;currentAuth=null;localStorage.removeItem('bd-session');local.remove('session');updateAccount();renderInbox()};
updateAccount();showGate();
if(supa){supa.auth.getSession().then(async({data})=>{if(data.session){try{currentAuth=data.session.user;const p=await ensureProfile(data.session.user);setSession({id:p.id,name:p.display_name,pager:p.pager_no})}catch(err){console.error('회원 프로필 복구 실패',err);$('#loginStatus').textContent=err.message}}else{current=null;local.remove('session');updateAccount()}});supa.channel('pager-live').on('postgres_changes',{event:'INSERT',schema:'public',table:'pager_messages'},()=>renderInbox()).subscribe()}

const pagerCodes={"486": "사랑해", "0000": "보고 싶다", "0001": "영원히 하나가 되자", "0242": "연인 사이", "0404": "영원히 사랑해", "1004": "당신의 천사", "1052": "사랑해", "1350": "너 없이는 못 살겠다", "4444": "사랑하는 사람이 사랑하는 사람에게", "5233": "미안해요", "5875": "오빠 싫어", "5842": "오빠와 동생 사이", "7142": "친한 사이", "7179": "친한 친구", "7474": "죽도록 사랑해", "7942": "친구 사이", "100": "돌아와", "045": "빵 사 와", "075": "공 치러 가자", "0925": "볼링장 가자", "0929": "볼링장 가자", "1142": "전화하지 마", "1255": "내가 있는 곳으로 오시오", "1414": "식사나 함께합시다", "1717": "일찍 오세요", "175": "일찍 와", "1750": "일찍 오렴", "5114": "오늘 밤에 전화해라", "825": "빨리 와", "8282": "빨리 와", "9090": "고고", "0027": "땡땡이 치자", "0909": "모든 것이 취소됐다", "108": "괴롭다, 고민 중이다", "112": "긴급 상황", "119": "긴급 호출", "230": "이상 무", "505": "S.O.S", "515": "오~ 이런", "929": "그리고", "1008": "난 지금 고민스러워", "1200": "일이 빵빵", "1212": "술이 먹고 싶어", "1472": "일이 잘되고 있다", "2848": "이판사판", "2929": "짜증 난다", "4175": "생일 축하해", "5200": "오늘은 잊을 수 없는 날입니다", "7115": "축하해요", "8888": "나 팔팔하다", "9413": "구사일생"};

let activePagerInput = $('#toPager');
['#toPager','#pagerMsg'].forEach(selector=>{
 const field=$(selector);
 field.addEventListener('focus',()=>{
  activePagerInput=field;
  showLCD(field.value||'----',selector==='#toPager'?'RECIPIENT':'MESSAGE');
 });
 field.addEventListener('click',()=>{activePagerInput=field});
});
$('#toPager').addEventListener('input',e=>{
 e.target.value=e.target.value.replace(/\D/g,'').slice(0,4);
 showLCD(e.target.value||'----','RECIPIENT');
});
$('#pagerMsg').addEventListener('input',e=>{
 e.target.value=e.target.value.replace(/\D/g,'').slice(0,4);
 showLCD(e.target.value||'----','MESSAGE');
});
$$('[data-code]').forEach(b=>b.onclick=()=>{
 activePagerInput=$('#pagerMsg');
 activePagerInput.value=b.dataset.code;
 activePagerInput.focus();
 showLCD(activePagerInput.value,'CODE READY');
});
$('#keypad').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const input=activePagerInput||$('#toPager');
 const v=b.textContent.trim();
 if(v==='⌫'||v==='⌦')input.value=input.value.slice(0,-1);
 else if(/^\d$/.test(v)&&input.value.length<4)input.value+=v;
 input.focus();
 showLCD(input.value||'----',input.id==='toPager'?'RECIPIENT':'MESSAGE');
});

// Signature menu: one centered slide at a time.
(()=>{
 const slides=$$('.signatureSlide'),dots=$$('#signatureDots button');
 if(!slides.length)return;
 let index=0;
 const show=(next)=>{
  index=(next+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle('active',i===index));
  dots.forEach((dot,i)=>dot.classList.toggle('selected',i===index));
 };
 $('#signaturePrev').addEventListener('click',()=>show(index-1));
 $('#signatureNext').addEventListener('click',()=>show(index+1));
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i)));
})();

async function getMessages(){if(supa&&current?.id&&!String(current.id).startsWith('local-')){const {data,error}=await supa.from('pager_messages').select('id,message,created_at,sender_profile:profiles!pager_messages_sender_fkey(display_name,pager_no),recipient_profile:profiles!pager_messages_recipient_fkey(display_name,pager_no)').or(`sender.eq.${current.id},recipient.eq.${current.id}`).order('created_at',{ascending:false}).limit(40);if(!error)return data.map(x=>({from:x.sender_profile?.display_name||'손님',to:x.recipient_profile?.display_name||'손님',fromPager:x.sender_profile?.pager_no,toPager:x.recipient_profile?.pager_no,message:x.message,time:new Date(x.created_at).toLocaleString('ko-KR')}))}return local.get('messages')||[]}
async function renderInbox(){const m=await getMessages();const mine=m.filter(x=>current&&(x.to===current.name||x.from===current.name||x.toPager===current.pager||x.fromPager===current.pager));const rows=mine.map(x=>`<div class="messageRow"><span>${x.from===current?.name||x.fromPager===current?.pager?'보냄':'받음'} · ${esc(x.from)} → ${esc(x.to)} <b>${esc(x.message)}</b> ${pagerCodes[x.message]?`· ${pagerCodes[x.message]}`:''}</span><small>${esc(x.time)}</small></div>`).join('')||'<p class="sub">아직 도착한 호출이 없습니다.</p>';$('#pagerMessages').innerHTML=rows;$('#inboxFull').innerHTML=rows}
$('#pagerForm').onsubmit=async e=>{e.preventDefault();if(!current){$('#pagerStatus').textContent='먼저 회원가입 또는 로그인하세요.';showGate();return}const target=$('#toPager').value.trim(),message=$('#pagerMsg').value.trim();if(!/^\d{3,4}$/.test(target)||!/^\d{3,4}$/.test(message)){$('#pagerStatus').textContent='삐삐 번호와 숫자 메시지는 3~4자리로 입력하세요.';return}try{if(supa&&!String(current.id).startsWith('local-')){const {data:recipient,error:re}=await supa.from('profiles').select('id,display_name').eq('pager_no',target).single();if(re||!recipient)throw Error('등록된 삐삐 번호가 아닙니다.');const {error}=await supa.from('pager_messages').insert({sender:current.id,recipient:recipient.id,message});if(error)throw error;$('#pagerStatus').textContent=`${recipient.display_name}님에게 호출을 보냈습니다.`}else{const to=users().find(u=>u.pager===target);if(!to)throw Error('이 브라우저에 등록된 번호가 아닙니다. 다른 기기 간 전송은 Supabase 연결 후 가능합니다.');const all=local.get('messages')||[];all.push({from:current.name,fromPager:current.pager,to:to.name,toPager:to.pager,message,time:new Date().toLocaleString('ko-KR')});local.set('messages',all);$('#pagerStatus').textContent=`${to.name}님에게 호출을 보냈습니다.`}showLCD('CALL','SENT');$('#pagerSound').currentTime=0;$('#pagerSound').play().catch(()=>{});$('#pagerMsg').value='';renderInbox()}catch(err){$('#pagerStatus').textContent=err.message}};
updateAccount();

function drawCanvas(canvas,color,size,save){const ctx=canvas.getContext('2d');let active=false,last=null;ctx.lineCap='round';ctx.lineJoin='round';function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}canvas.addEventListener('pointerdown',e=>{active=true;last=point(e);canvas.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(last.x,last.y)});canvas.addEventListener('pointermove',e=>{if(!active)return;const p=point(e);ctx.strokeStyle=color.value;ctx.lineWidth=Number(size.value);ctx.lineTo(p.x,p.y);ctx.stroke();last=p});['pointerup','pointercancel','pointerleave'].forEach(ev=>canvas.addEventListener(ev,()=>active=false));return{clear(){ctx.clearRect(0,0,canvas.width,canvas.height)},save(){save(canvas.toDataURL('image/png'))}}}
let wallChar='public';const drawingStore=local.get('drawings')||{};
let graffitiSaving=false;
async function storeDrawing(char,data){
 const status=$('#wallStatus');
 if(graffitiSaving){if(status)status.textContent='이전 낙서를 저장 중입니다. 잠시 기다려 주세요.';return}
 if(!supa){if(status)status.textContent='서버 연결이 없습니다. 로그인 후 다시 시도하세요.';return}
 graffitiSaving=true;
 try{
  // Do not trust the browser-cached profile for authorization.
  // Resolve the current Supabase Auth user for every save.
  let {data:authData,error:authError}=await supa.auth.getUser();
  if(authError||!authData?.user){
   const refreshed=await supa.auth.refreshSession();
   if(refreshed.error)throw new Error('로그인 세션이 만료되었습니다. 로그아웃 후 다시 로그인해 주세요.');
   ({data:authData,error:authError}=await supa.auth.getUser());
  }
  const user=authData?.user;
  if(authError||!user)throw new Error('로그인 상태를 확인할 수 없습니다. 다시 로그인해 주세요.');
  if(!current?.id||String(current.id).startsWith('local-'))throw new Error('서버 회원으로 로그인한 뒤 낙서를 저장해 주세요.');
  if(String(current.id)!==String(user.id)){
   console.warn('프로필 ID와 Supabase Auth ID가 달라 Auth ID를 사용합니다.',{profileId:current.id,authId:user.id});
  }
  const {error}=await supa.from('graffiti').insert({character_key:char,author:user.id,image_data:data});
  if(error){
   console.error('낙서 서버 저장 실패:',{code:error.code,message:error.message,details:error.details,hint:error.hint,char,userId:user.id});
   if(status)status.textContent=error.message==='permission denied for table graffiti'
    ?'서버 인증 권한이 적용되지 않았습니다. 로그아웃 후 다시 로그인해 주세요.'
    :'낙서 저장 실패: '+error.message;
   return;
  }
  if(status)status.textContent='낙서가 서버에 저장되었습니다.';
  await renderDrawings(char);
 }catch(err){
  console.error('낙서 저장 중 오류:',err);
  if(status)status.textContent=err.message||'낙서 저장에 실패했습니다.';
 }finally{graffitiSaving=false}
}
async function renderDrawings(char){
 const target=char==='public'?'#wallSaved':`#saved-${char}`;const el=$(target);if(!el)return;
 let arr=(local.get('drawings')||{})[char]||[];
 if(supa&&current?.id&&!String(current.id).startsWith('local-')){
  const {data,error}=await supa.from('graffiti').select('id,image_data,created_at').eq('character_key',char).order('created_at',{ascending:true}).limit(100);
  if(error){console.warn('공유 낙서 불러오기 실패:',error);const status=$('#wallStatus');if(status)status.textContent='공유 낙서를 불러오지 못했습니다: '+error.message}
  else arr=(data||[]).map(x=>x.image_data);
 }
 el.innerHTML=arr.slice(-12).map(src=>`<img src="${src}" alt="손님이 직접 쓴 낙서">`).join('');
}
let graffitiChannel=null;
function refreshSharedGraffiti(){
 if(!supa)return;
 if(graffitiChannel){supa.removeChannel(graffitiChannel);graffitiChannel=null;}
 graffitiChannel=supa.channel('graffiti-live-sync')
  .on('postgres_changes',{event:'*',schema:'public',table:'graffiti'},payload=>{
   const char=payload.new?.character_key||payload.old?.character_key;
   if(char)renderDrawings(char);
   else ['public','owner','manager'].forEach(renderDrawings);
  })
  .subscribe(status=>{
   const statusEl=$('#wallStatus');
   if(statusEl&&status==='SUBSCRIBED')statusEl.textContent='낙서벽 실시간 공유 연결됨';
   if(statusEl&&(status==='CHANNEL_ERROR'||status==='TIMED_OUT'))statusEl.textContent='실시간 연결 오류. 로그인 상태와 Supabase Realtime 설정을 확인하세요.';
  });
}
const wallCanvas=drawCanvas($('#canvas-wall'),$('#wallColor'),$('#wallSize'),data=>storeDrawing(wallChar,data));
const charCanvases={};['owner','manager'].forEach(ch=>{charCanvases[ch]=drawCanvas($(`#canvas-${ch}`),$(`#color-${ch}`),$(`#size-${ch}`),data=>storeDrawing(ch,data));renderDrawings(ch)});
$('#wall').addEventListener('click',e=>{const b=e.target.closest('[data-wall-char]');if(!b)return;wallChar=b.dataset.wallChar;$$('[data-wall-char]').forEach(x=>x.classList.toggle('selected',x===b));renderDrawings(wallChar)});
$('#wallClear').onclick=()=>wallCanvas.clear();$('#wallSave').onclick=()=>wallCanvas.save();
$$('[data-clear]').forEach(b=>b.onclick=()=>{const c=b.dataset.clear;if(charCanvases[c])charCanvases[c].clear()});
$$('[data-save]').forEach(b=>b.onclick=()=>{const c=b.dataset.save;if(charCanvases[c])charCanvases[c].save()});
renderDrawings('public');
refreshSharedGraffiti();

$$('.characterWall').forEach(wall=>{
 wall.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse')wall.classList.remove('tools-hidden');
 });
 wall.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse')wall.classList.add('tools-hidden');
 });
});


let girls=[];let visibleGirls=3;
function renderGirls(){const arr=girls.slice(0,visibleGirls);$('#girlsGrid').innerHTML=arr.map((g,i)=>`<article class="girlCard"><img src="${esc(g.image||'assets/shop-interior-booth.webp')}" alt="${esc(g.name)}"><div><h3>${esc(g.name)}</h3><p>${g.age?`나이 ${esc(g.age)}세 · `:''}${esc(g.height||'')}</p><p>${esc(g.bio||'')}</p><button class="outline" data-girl-wall="${esc(g.wall_key??i)}">이 아가씨에게 손글씨 남기기</button></div></article>`).join('');$('#noGirls').hidden=girls.length>0;$('#girlsMore').hidden=girls.length<=visibleGirls;$('#girlWallTabs').innerHTML=girls.map((g,i)=>`<button data-wall-char="girl-${esc(g.wall_key??i)}">${esc(g.name)}</button>`).join('')}
renderGirls();$('#girlsMore').onclick=()=>{visibleGirls+=3;renderGirls()};
async function readGirlPhoto(file){
 if(!file)return '';
 if(!file.type.startsWith('image/'))throw Error('이미지 파일만 선택할 수 있습니다.');
 if(file.size>12*1024*1024)throw Error('사진은 12MB 이하 파일을 선택하세요.');
 const source=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('사진 파일을 읽지 못했습니다.'));r.readAsDataURL(file)});
 const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('이미지를 열 수 없습니다.'));i.src=source});
 const scale=Math.min(1,1200/Math.max(img.width,img.height));
 const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 return await new Promise((resolve,reject)=>canvas.toBlob(blob=>{if(!blob)return reject(Error('사진 변환에 실패했습니다.'));const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('변환된 사진을 읽지 못했습니다.'));r.readAsDataURL(blob)},'image/webp',0.78));
}
$('#girlForm').onsubmit=async e=>{
 e.preventDefault();const submit=e.submitter;submit.disabled=true;const status=$('#girlImageStatus');status.textContent='사진을 준비하고 있습니다.';
 try{
  const photo=await readGirlPhoto($('#girlImageFile').files[0]);
  if(!adminAuthUser||!adminSupa)throw Error('사장실에 로그인하세요.');
  let image=editingGirl?.image||'assets/shop-interior-booth.webp';
  if(photo){const blob=await (await fetch(photo)).blob();const path=crypto.randomUUID()+'.webp';const {error}=await adminSupa.storage.from('staff-photos').upload(path,blob,{contentType:blob.type});if(error)throw error;image=adminSupa.storage.from('staff-photos').getPublicUrl(path).data.publicUrl;}
  const payload={name:$('#girlName').value.trim(),age:$('#girlAge').value,height:$('#girlHeight').value,bio:$('#girlBio').value,image};
  const query=editingGirl?adminSupa.from('staff_profiles').update(payload).eq('id',editingGirl.id):adminSupa.from('staff_profiles').insert(payload);
  const {error}=await query.select('id').single();if(error)throw error;
  resetGirl();await loadSharedContent();status.textContent='저장 완료';
 }catch(err){status.textContent=err.message||'등록에 실패했습니다.'}
 finally{submit.disabled=false}
};
$('#girlsGrid').addEventListener('click',e=>{const b=e.target.closest('[data-girl-wall]');if(!b)return;wallChar='girl-'+b.dataset.girlWall;showTab('wall');$$('[data-wall-char]').forEach(x=>x.classList.toggle('selected',x.dataset.wallChar===wallChar));renderDrawings(wallChar)});

let notices=[],editingGirl=null,editingNotice=null;
function renderNotices(){const markup=notices.map(n=>`<article class="messageRow"><span><b>${esc(n.title)}</b><p style="white-space:pre-wrap">${esc(n.body)}</p></span><small>${esc(n.date)}</small></article>`).join('');$('#publicNoticeList').innerHTML=markup||'등록된 공지사항이 없습니다.';}
function resetGirl(){editingGirl=null;$('#girlForm').reset();$('#girlSave').textContent='등록하기';$('#girlCancel').hidden=true;}
function resetNotice(){editingNotice=null;$('#noticeForm').reset();$('#noticeSave').textContent='공지 등록';$('#noticeCancel').hidden=true;}
$('#girlCancel').onclick=resetGirl;$('#noticeCancel').onclick=resetNotice;
$('#manageGirls').onclick=()=>{$('#staffManage').hidden=false;$('#noticeManage').hidden=true;$('#djManage').hidden=true;};
$('#manageNotices').onclick=()=>{$('#staffManage').hidden=true;$('#noticeManage').hidden=false;$('#djManage').hidden=true;};
$('#manageDJ').onclick=()=>{$('#staffManage').hidden=true;$('#noticeManage').hidden=true;$('#djManage').hidden=false;loadDjAdmin();};
$('#noticeForm').onsubmit=async e=>{e.preventDefault();const button=e.submitter;button.disabled=true;try{if(!adminAuthUser||!adminSupa)throw Error('관리자 인증이 필요합니다.');const payload={title:$('#noticeTitle').value.trim(),body:$('#noticeBody').value,date:new Date().toLocaleDateString('ko-KR')};const query=editingNotice?adminSupa.from('shop_notices').update(payload).eq('id',editingNotice.id):adminSupa.from('shop_notices').insert(payload);const {error}=await query.select('id').single();if(error)throw error;resetNotice();await loadSharedContent();}catch(err){alert(err.message)}finally{button.disabled=false}};
let adminAuthUser=null;
const adminSupa=(dbConfig?.url&&dbConfig?.anonKey&&window.supabase?.createClient)?window.supabase.createClient(dbConfig.url,dbConfig.anonKey,{auth:{storageKey:'bd-admin-auth',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}):null;
$('#adminLogin').addEventListener('submit',async e=>{
 e.preventDefault();
 const button=e.submitter;
 button.disabled=true;
 $('#adminStatus').textContent='관리자 계정을 확인하고 있습니다.';
 try{
  if(!adminSupa)throw Error('Supabase 연결이 없습니다. supabase/config.js 설정을 확인하세요.');
  const email=$('#adminEmail').value.trim().toLowerCase();
  const password=$('#adminPass').value;
  if(!email||!password)throw Error('사장 전용 이메일과 비밀번호를 입력하세요.');
  const {data,error}=await adminSupa.auth.signInWithPassword({email,password});
  if(error)throw Error(error.message);
  const {data:profile,error:profileError}=await adminSupa.from('profiles').select('id,display_name,role').eq('id',data.user.id).maybeSingle();
  if(profileError)throw Error('관리자 권한 조회 실패: '+profileError.message);
  if(!profile||profile.role!=='admin'){
    await adminSupa.auth.signOut();
    throw Error('이 계정에는 사장실 관리자 권한이 없습니다.');
  }
  adminAuthUser=data.user;
  $('#adminPanel').hidden=false;
  $('#adminIdentity').textContent=`${profile.display_name} · 관리자 인증됨`;
  $('#adminStatus').textContent='사장실에 로그인했습니다.';
  await loadSharedContent();
 }catch(err){
  $('#adminPanel').hidden=true;
  $('#adminStatus').textContent=err.message||'관리자 로그인에 실패했습니다.';
 }finally{button.disabled=false}
});
$('#adminLogout').onclick=async()=>{
 if(adminSupa)await adminSupa.auth.signOut();
 adminAuthUser=null;
 $('#adminPanel').hidden=true;
 $('#adminPass').value='';
 $('#adminStatus').textContent='사장실에서 로그아웃했습니다.';
};

const publicSupa=supa?window.supabase.createClient(dbConfig.url,dbConfig.anonKey,{auth:{storageKey:"bd-public-read",persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}):null;

let djRows=[];
function formatDjDate(value){try{return new Date(value).toLocaleString('ko-KR')}catch{return ''}}
function renderDjPublic(rows){
 const stories=rows.filter(x=>x.kind==='story');
 const requests=rows.filter(x=>x.kind==='request');
 $('#djStories').innerHTML=stories.map(x=>`<article class="djCard"><small><span class="djAnon">익명의 손님</span> · ${esc(formatDjDate(x.created_at))}</small><h3>${esc(x.title||'사연')}</h3><p>${esc(x.body||'')}</p></article>`).join('')||'<p class="sub">아직 도착한 사연이 없습니다.</p>';
 $('#djRequests').innerHTML=requests.map(x=>`<article class="djCard"><small><span class="djAnon">익명의 손님</span> · ${esc(formatDjDate(x.created_at))}</small><h3>${esc(x.song_title||'')}</h3><p><b>${esc(x.artist||'')}</b></p>${x.reason?`<p>${esc(x.reason)}</p>`:''}</article>`).join('')||'<p class="sub">아직 신청곡이 없습니다.</p>';
}
async function loadDjPublic(){
 if(!publicSupa)return;
 const {data,error}=await publicSupa.from('dj_public_submissions').select('id,kind,title,body,song_title,artist,reason,created_at').order('created_at',{ascending:false}).limit(100);
 if(error){$('#djStories').textContent='사연을 불러오지 못했습니다.';$('#djRequests').textContent='신청곡을 불러오지 못했습니다.';console.warn('DJ 공개 목록 조회 실패',error);return}
 djRows=data||[];renderDjPublic(djRows);
 if(adminAuthUser)await loadDjAdmin();
}
async function submitDj(kind,values,statusEl){
 statusEl.textContent='';
 if(!supa||!current?.id||String(current.id).startsWith('local-')){statusEl.textContent='사연과 신청곡은 회원 로그인 후 보낼 수 있습니다.';return}
 const {data:authData,error:authError}=await supa.auth.getUser();
 if(authError||!authData?.user||authData.user.id!==current.id){statusEl.textContent='로그인 상태를 확인할 수 없습니다. 다시 로그인해 주세요.';return}
 const payload={kind,author_id:authData.user.id,...values};
 const {error}=await supa.from('dj_submissions').insert(payload);
 if(error){statusEl.textContent='전송하지 못했습니다: '+error.message;return}
 statusEl.textContent=kind==='story'?'사연을 익명으로 보냈습니다.':'신청곡을 익명으로 보냈습니다.';
 statusEl.closest('form').reset();
 await loadDjPublic();
}
$('#djStoryForm').addEventListener('submit',e=>{
 e.preventDefault();
 submitDj('story',{title:$('#djStoryTitle').value.trim(),body:$('#djStoryBody').value.trim()},$('#djStoryStatus'));
});
$('#djRequestForm').addEventListener('submit',e=>{
 e.preventDefault();
 submitDj('request',{song_title:$('#djSongTitle').value.trim(),artist:$('#djArtist').value.trim(),reason:$('#djReason').value.trim()},$('#djRequestStatus'));
});
async function loadDjAdmin(){
 if(!adminAuthUser||!adminSupa)return;
 const {data,error}=await adminSupa.from('dj_submissions').select('*').order('created_at',{ascending:false}).limit(200);
 if(error){$('#sharedStatus').textContent='DJ 관리 조회 실패: '+error.message;return}
 const rows=data||[];
 const authorIds=[...new Set(rows.map(x=>x.author_id).filter(Boolean))];
 const {data:authors}=authorIds.length?await adminSupa.from('profiles').select('id,display_name,pager_no').in('id',authorIds):{data:[]};
 const authorMap=new Map((authors||[]).map(a=>[a.id,`${a.display_name} · 삐삐 ${a.pager_no}`]));
 const render=(kind)=>rows.filter(x=>x.kind===kind).map(x=>`<article class="djAdminCard"><small>${esc(formatDjDate(x.created_at))} · 작성자: ${esc(authorMap.get(x.author_id)||'회원 정보 확인 불가')}</small>${kind==='story'?`<h4>${esc(x.title||'사연')}</h4><p>${esc(x.body||'')}</p>`:`<h4>${esc(x.song_title||'')} · ${esc(x.artist||'')}</h4><p>${esc(x.reason||'')}</p>`}<p>상태: ${x.is_read?'확인함':'미확인'}</p><button type="button" data-dj-read="${x.id}" data-read="${x.is_read?'false':'true'}">${x.is_read?'미확인으로':'확인 완료'}</button><button type="button" data-dj-delete="${x.id}">삭제</button></article>`).join('')||'<p class="sub">등록된 항목이 없습니다.</p>';
 $('#djAdminStories').innerHTML=render('story');$('#djAdminRequests').innerHTML=render('request');
 for(const el of [$('#djAdminStories'),$('#djAdminRequests')])el.onclick=async e=>{
  const b=e.target.closest('button');if(!b||!adminAuthUser)return;
  try{
   if(b.dataset.djRead){const {error}=await adminSupa.from('dj_submissions').update({is_read:b.dataset.read==='true'}).eq('id',b.dataset.djRead);if(error)throw error}
   else if(b.dataset.djDelete&&confirm('이 항목을 삭제할까요?')){const {error}=await adminSupa.from('dj_submissions').delete().eq('id',b.dataset.djDelete);if(error)throw error}
   await loadDjAdmin();await loadDjPublic();
  }catch(err){alert(err.message)}
 };
}
async function loadSharedContent(){
 if(!supa)return;
 const [g,n]=await Promise.all([publicSupa.from('staff_profiles').select('*').order('wall_key'),publicSupa.from('shop_notices').select('*').order('id',{ascending:false})]);
 if(!g.error){girls=g.data||[];renderGirls();}else $('#noGirls').textContent='소개를 불러오지 못했습니다.';
 if(!n.error){notices=n.data||[];renderNotices();}else $('#publicNoticeList').textContent='공지를 불러오지 못했습니다.';
 if(adminAuthUser){const [ag,an]=await Promise.all([adminSupa.from('staff_profiles').select('*').order('wall_key'),adminSupa.from('shop_notices').select('*').order('id',{ascending:false})]);$('#sharedStatus').textContent=[g.error,n.error,ag.error,an.error].filter(Boolean).map(x=>x.message).join(' / ');renderSharedAdmin(ag.data||[],an.data||[]);}
 await loadDjPublic();
}
function renderSharedAdmin(gs,ns){
 $('#girlAdmin').innerHTML=gs.map(g=>`<article class="messageRow"><span>${esc(g.name)}</span><button type="button" data-edit="${esc(g.id)}">수정</button><button type="button" data-delete="${esc(g.id)}">삭제</button></article>`).join('')||'등록된 프로필 없음';
 $('#noticeList').innerHTML=ns.map(n=>`<article class="messageRow"><span>${esc(n.title)}</span><button type="button" data-edit="${esc(n.id)}">수정</button><button type="button" data-delete="${esc(n.id)}">삭제</button></article>`).join('')||'등록된 공지 없음';
 for(const [el,rows,table] of [[$('#girlAdmin'),gs,'staff_profiles'],[$('#noticeList'),ns,'shop_notices']])el.onclick=async e=>{const b=e.target.closest('button');if(!b||!adminAuthUser)return;const row=rows.find(x=>String(x.id)===(b.dataset.edit||b.dataset.delete));if(!row)return;try{if(b.dataset.edit){if(table==='staff_profiles'){editingGirl=row;for(const [id,key] of [['girlName','name'],['girlAge','age'],['girlHeight','height'],['girlBio','bio']])$('#'+id).value=row[key]||'';$('#girlImageFile').value='';$('#girlSave').textContent='수정 저장';$('#girlCancel').hidden=false;$('#girlForm').scrollIntoView();}else{editingNotice=row;$('#noticeTitle').value=row.title;$('#noticeBody').value=row.body;$('#noticeSave').textContent='수정 저장';$('#noticeCancel').hidden=false;$('#noticeForm').scrollIntoView();}}else if(confirm('삭제할까요?')){const {error}=await adminSupa.from(table).delete().eq('id',row.id).select('id').single();if(error)throw error;if(table==='staff_profiles')resetGirl();else resetNotice();await loadSharedContent();}}catch(err){alert(err.message)}};
}
loadSharedContent();
loadDjPublic();
if(supa){setInterval(()=>{if(!document.hidden)loadSharedContent()},10000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadSharedContent()});}
