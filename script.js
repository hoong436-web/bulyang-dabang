const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const dbConfig=window.BULYANG_SUPABASE||null;
let supa=null;
if(dbConfig?.url&&dbConfig?.anonKey&&window.supabase?.createClient){try{supa=window.supabase.createClient(dbConfig.url,dbConfig.anonKey)}catch(e){console.warn('Supabase config error',e)}}
const local={get(k){try{return JSON.parse(localStorage.getItem('bd-'+k)||'null')}catch{return null}},set(k,v){localStorage.setItem('bd-'+k,JSON.stringify(v))},remove(k){localStorage.removeItem('bd-'+k)}};
let current=local.get('session')||null, currentAuth=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
function setSession(u){current=u;local.set('session',u);updateAccount();renderInbox()}
function updateAccount(){const pager=current?.pager||'로그인 후 발급';$('#myPager').textContent=pager;$('#myPagerAccount').textContent=pager;$('#pagerUser').textContent=current?`${current.name}님, 불량다방 삐삐가 개통되었습니다.`:'아직 로그인하지 않았습니다.';showLCD(current?.pager||'----',current?'MY PAGER':'READY · 1998')}
function showGate(){if(!current&&!sessionStorage.getItem('bd-gate-dismissed'))$('#signupGate').classList.add('show')}
function closeGate(){ $('#signupGate').classList.remove('show');sessionStorage.setItem('bd-gate-dismissed','1')}
function localSignup(name,pass){let all=users();if(all.some(u=>u.name.toLowerCase()===name.toLowerCase()))throw Error('이미 사용 중인 이름입니다.');let u={id:'local-'+Date.now(),name,pass,pager:uniquePager(),created:new Date().toISOString()};local.set('users',[...all,u]);setSession(u);return u}
function localLogin(name,pass){let u=users().find(x=>x.name.toLowerCase()===name.toLowerCase()&&x.pass===pass);if(!u)throw Error('이름 또는 비밀번호를 확인하세요.');setSession(u);return u}
function accountEmail(name){const normalized=String(name).trim().normalize('NFKC').toLocaleLowerCase('en-US');const slug=[...normalized].map(c=>c.codePointAt(0).toString(16)).join('-');return 'guest-'+slug+'@members.bulyangdabang.com'}
function requireSupabase(){if(!supa)throw Error('Supabase 연결을 확인할 수 없습니다. supabase/config.js의 URL과 Publishable key, GitHub Pages 배포 상태를 확인하세요.')}
async function signup(name,pass){
  requireSupabase();
  if(!name||name.length>18)throw Error('이름은 1~18자로 입력하세요.');
  if(pass.length<6)throw Error('비밀번호는 6자 이상이어야 합니다.');
  const email=accountEmail(name);
  const {data,error}=await supa.auth.signUp({email,password:pass,options:{data:{display_name:name}}});
  if(error){if(/already registered|already been registered|user exists/i.test(error.message))throw Error('이미 가입된 이름입니다. 로그인하거나 다른 이름을 사용하세요.');throw error;}
  if(!data.user)throw Error('회원 등록 응답이 없습니다.');
  if(!data.session){throw Error('Supabase가 이메일 인증을 요구하고 있습니다. 이 사이트는 이름·비밀번호 가입 방식이라 이메일 인증을 끈 뒤 가입해야 합니다. 계정은 이미 생성됐을 수 있으니 지금 같은 이름으로 재가입하지 마세요.');}
  currentAuth=data.user;
  const {data:profile,error:profileError}=await supa.from('profiles').select('id,display_name,pager_no,role').eq('id',data.user.id).maybeSingle();
  if(profileError)throw profileError;
  if(!profile)throw Error('인증 계정은 만들어졌지만 회원 프로필이 없습니다. Supabase의 on_auth_user_created 트리거와 handle_new_user 함수를 확인해야 합니다.');
  setSession({id:profile.id,name:profile.display_name,pager:profile.pager_no,role:profile.role});
  return current;
}
async function login(name,pass){
  requireSupabase();
  const email=accountEmail(name);
  const {data,error}=await supa.auth.signInWithPassword({email,password:pass});
  if(error)throw Error(/email not confirmed/i.test(error.message)?'이메일 인증이 완료되지 않은 계정입니다. 이름·비밀번호 방식으로 운영하려면 Confirm email 설정을 끈 뒤 미인증 테스트 계정을 정리해야 합니다.':error.message);
  currentAuth=data.user;
  const {data:profile,error:profileError}=await supa.from('profiles').select('*').eq('id',data.user.id).single();
  if(profileError)throw profileError;
  setSession({id:data.user.id,name:profile.display_name,pager:profile.pager_no,role:profile.role});
  return current;
}
$('#signup').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{const u=await signup($('#signupName').value.trim(),$('#signupPass').value);$('#signupStatus').textContent=`가입 완료 · 삐삐 번호 ${u.pager}`;$('#pagerSound').play().catch(()=>{});closeGate()}catch(err){$('#signupStatus').textContent=err.message}finally{b.disabled=false}};
$('#login').onsubmit=async e=>{e.preventDefault();try{await login($('#loginName').value.trim(),$('#loginPass').value);$('#loginStatus').textContent='로그인했습니다.';closeGate()}catch(err){$('#loginStatus').textContent=err.message}};
$('#gateSignup').onsubmit=async e=>{e.preventDefault();try{const u=await signup($('#gateName').value.trim(),$('#gatePass').value);$('#gateStatus').textContent=`환영합니다. 삐삐 번호 ${u.pager}가 발급되었습니다.`;$('#pagerSound').play().catch(()=>{});setTimeout(closeGate,800)}catch(err){$('#gateStatus').textContent=err.message}};
$('#gateClose').onclick=closeGate;$('#guestEnter').onclick=closeGate;$('#gateLogin').onclick=()=>{closeGate();showTab('account');$('#loginName').focus()};
$('#logout').onclick=async()=>{if(supa)await supa.auth.signOut();current=null;currentAuth=null;localStorage.removeItem('bd-session');local.remove('session');updateAccount();renderInbox()};
updateAccount();showGate();
if(supa){supa.auth.getSession().then(async({data})=>{if(data.session){const {data:p}=await supa.from('profiles').select('*').eq('id',data.session.user.id).maybeSingle();if(p){currentAuth=data.session.user;setSession({id:p.id,name:p.display_name,pager:p.pager_no})}}else{current=null;local.remove('session');updateAccount()}});supa.channel('pager-live').on('postgres_changes',{event:'INSERT',schema:'public',table:'pager_messages'},()=>renderInbox()).subscribe()}

const pagerCodes={486:'사랑해',1004:'천사',8282:'빨리빨리',1212:'홀짝홀짝',7942:'친구 사이'};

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
async function storeDrawing(char,data){const d=local.get('drawings')||{};d[char]=d[char]||[];d[char].push(data);local.set('drawings',d);if(supa&&current?.id&&!String(current.id).startsWith('local-')){const {error}=await supa.from('graffiti').insert({character_key:char,author:current.id,image_data:data});if(error)console.warn('낙서 동기화 실패',error)}renderDrawings(char)}
async function renderDrawings(char){const target=char==='public'?'#wallSaved':`#saved-${char}`;const el=$(target);if(!el)return;let arr=(local.get('drawings')||{})[char]||[];if(supa&&current?.id&&!String(current.id).startsWith('local-')){const {data,error}=await supa.from('graffiti').select('image_data').eq('character_key',char).order('created_at',{ascending:false}).limit(12);if(!error&&data?.length)arr=data.map(x=>x.image_data).reverse()}el.innerHTML=arr.slice(-12).map(src=>`<img src="${src}" alt="손님이 직접 쓴 낙서">`).join('')}
const wallCanvas=drawCanvas($('#canvas-wall'),$('#wallColor'),$('#wallSize'),data=>storeDrawing(wallChar,data));
const charCanvases={};['owner','manager'].forEach(ch=>{charCanvases[ch]=drawCanvas($(`#canvas-${ch}`),$(`#color-${ch}`),$(`#size-${ch}`),data=>storeDrawing(ch,data));renderDrawings(ch)});
$('#wall').addEventListener('click',e=>{const b=e.target.closest('[data-wall-char]');if(!b)return;wallChar=b.dataset.wallChar;$$('[data-wall-char]').forEach(x=>x.classList.toggle('selected',x===b));renderDrawings(wallChar)});
$('#wallClear').onclick=()=>wallCanvas.clear();$('#wallSave').onclick=()=>wallCanvas.save();
$$('[data-clear]').forEach(b=>b.onclick=()=>{const c=b.dataset.clear;if(charCanvases[c])charCanvases[c].clear()});
$$('[data-save]').forEach(b=>b.onclick=()=>{const c=b.dataset.save;if(charCanvases[c])charCanvases[c].save()});
renderDrawings('public');

$$('.characterWall').forEach(wall=>{
 wall.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse')wall.classList.remove('tools-hidden');
 });
 wall.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse')wall.classList.add('tools-hidden');
 });
});


let girls=local.get('girls')||[];let visibleGirls=3;
function renderGirls(){const arr=girls.slice(0,visibleGirls);$('#girlsGrid').innerHTML=arr.map((g,i)=>`<article class="girlCard"><img src="${esc(g.image||'assets/shop-interior-booth.webp')}" alt="${esc(g.name)}"><div><h3>${esc(g.name)}</h3><p>${g.age?`나이 ${esc(g.age)}세 · `:''}${esc(g.height||'')}</p><p>${esc(g.bio||'')}</p><button class="outline" data-girl-wall="${i}">이 아가씨에게 손글씨 남기기</button></div></article>`).join('');$('#noGirls').hidden=girls.length>0;$('#girlsMore').hidden=girls.length<=visibleGirls;$('#girlWallTabs').innerHTML=girls.map((g,i)=>`<button data-wall-char="girl-${i}">${esc(g.name)}</button>`).join('')}
renderGirls();$('#girlsMore').onclick=()=>{visibleGirls+=3;renderGirls()};
$('#girlForm').onsubmit=e=>{e.preventDefault();girls.push({name:$('#girlName').value,age:$('#girlAge').value,height:$('#girlHeight').value,bio:$('#girlBio').value,image:$('#girlImage').value});local.set('girls',girls);renderGirls();e.target.reset()};
$('#girlsGrid').addEventListener('click',e=>{const b=e.target.closest('[data-girl-wall]');if(!b)return;wallChar='girl-'+b.dataset.girlWall;showTab('wall');$$('[data-wall-char]').forEach(x=>x.classList.toggle('selected',x.dataset.wallChar===wallChar));renderDrawings(wallChar)});

let notices=local.get('notices')||[];function renderNotices(){$('#noticeList').innerHTML=notices.map(n=>`<article class="messageRow"><span><b>${esc(n.title)}</b> · ${esc(n.body)}</span><small>${esc(n.date)}</small></article>`).join('')}
$('#noticeForm').onsubmit=e=>{e.preventDefault();notices.unshift({title:$('#noticeTitle').value,body:$('#noticeBody').value,date:new Date().toLocaleDateString('ko-KR')});local.set('notices',notices);renderNotices();e.target.reset()};
$('#adminLogin').onsubmit=e=>{e.preventDefault();if($('#adminPass').value!==(local.get('adminPass')||'bulyang1998')){$('#adminStatus').textContent='비밀번호가 틀렸습니다.';return}$('#adminPanel').hidden=false;$('#adminStatus').textContent='사장실이 열렸습니다.';renderNotices()};
