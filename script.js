const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const nav=$('#mainNav'),toggle=$('#menuToggle');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
$$('.nav-group>.nav-label').forEach(a=>a.addEventListener('click',e=>{
  if(innerWidth<=720){const group=a.parentElement;if(group.querySelector('.mega')){e.preventDefault();group.classList.toggle('expanded');}}
}));
$$('#mainNav .mega a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');$$('.nav-group').forEach(g=>g.classList.remove('expanded'));toggle.setAttribute('aria-expanded','false');}));
document.addEventListener('click',e=>{if(innerWidth<=720&&!e.target.closest('.site-header')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});
const tracks=[
 {title:'강남의 순정',sub:'江南純情 · 불량다방 제1집',src:'assets/bgm-1.mp3',art:'assets/album-1.webp',label:'SIDE A · C-001'},
 {title:'홍콩행 편도표',sub:'香港單程票 · 불량다방 제2집',src:'assets/bgm-2.mp3',art:'assets/album-2.webp',label:'SIDE A · C-002'},
 {title:'그대에게 삐삐를',sub:'給你的呼喚 · 불량다방 제3집',src:'assets/bgm-3.mp3',art:'assets/album-3.webp',label:'SIDE A · C-003'}
];
const audio=$('#audioPlayer'),play=$('#musicToggle'),deck=$('.cassette-deck'),insert=$('#sfxInsert');
let current=0;
function fmt(v){if(!Number.isFinite(v))return'0:00';return Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0')}
function setTrack(i,autoplay=false){current=(i+tracks.length)%tracks.length;const t=tracks[current];audio.src=t.src;$('#trackTitle').textContent=t.title;$('#trackSub').textContent=t.sub;$('#albumArt').src=t.art;$('#albumArt').alt=t.title+' 앨범 재킷';$('#albumLabel').textContent=t.label;$$('.track-list button').forEach((b,j)=>b.classList.toggle('selected',j===current));$('#seekBar').value=0;$('#currentTime').textContent='0:00';if(autoplay)startPlay();}
async function startPlay(){try{if(insert){insert.currentTime=0;insert.volume=.45;insert.play().catch(()=>{});}await audio.play();play.textContent='Ⅱ';play.setAttribute('aria-label','일시정지');$('#deckStatus').textContent='PLAY';$('#musicStatus').textContent='PLAYING';deck.classList.add('playing');}catch(e){$('#musicStatus').textContent='재생 파일 확인';}}
function pause(){audio.pause();play.textContent='▶';play.setAttribute('aria-label','재생');$('#deckStatus').textContent='PAUSE';$('#musicStatus').textContent='PAUSED';deck.classList.remove('playing');}
play.addEventListener('click',()=>audio.paused?startPlay():pause());
$('#prevTrack').addEventListener('click',()=>setTrack(current-1,!audio.paused));
$('#nextTrack').addEventListener('click',()=>setTrack(current+1,!audio.paused));
$$('.track-list button').forEach(b=>b.addEventListener('click',()=>setTrack(Number(b.dataset.track),true)));
$('#volume').addEventListener('input',e=>audio.volume=Number(e.target.value));audio.volume=.75;
audio.addEventListener('timeupdate',()=>{if(audio.duration){$('#seekBar').value=audio.currentTime/audio.duration*100;$('#currentTime').textContent=fmt(audio.currentTime);$('#duration').textContent=fmt(audio.duration);}});
$('#seekBar').addEventListener('input',e=>{if(audio.duration)audio.currentTime=audio.duration*Number(e.target.value)/100;});
audio.addEventListener('ended',()=>setTrack(current+1,true));setTrack(0);
const pagerForm=$('#pagerForm');
$('#pagerNumber').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,4);});
$('#pagerMessage').addEventListener('input',e=>{$('#pagerScreen').textContent=e.target.value.replace(/\D/g,'').slice(0,4)||'----';e.target.value=e.target.value.replace(/\D/g,'').slice(0,4);});
pagerForm.addEventListener('submit',e=>{e.preventDefault();const recipient=$('#pagerNumber').value.padStart(4,'0'),code=$('#pagerMessage').value.padStart(4,'0');if(!recipient.trim()||!code.trim())return;$('#pagerScreen').textContent=code;$('#pagerFeedback').textContent=`호출 신호를 보냈습니다 · ${recipient} → ${code}`;const s=$('#sfxPager');if(s){s.currentTime=0;s.play().catch(()=>{});}const history=JSON.parse(localStorage.getItem('bd-pager-history')||'[]');history.unshift({recipient,code,time:new Date().toLocaleString('ko-KR')});localStorage.setItem('bd-pager-history',JSON.stringify(history.slice(0,6)));renderPager();});
function renderPager(){const list=JSON.parse(localStorage.getItem('bd-pager-history')||'[]');$('#pagerLog').innerHTML='<b>최근 호출</b>'+(list.length?list.map(x=>`<p>${x.time} · ${x.recipient} → <strong>${x.code}</strong></p>`).join(''):'<p>아직 도착한 호출이 없습니다.</p>');}renderPager();
const wallForm=$('#wallForm');wallForm.addEventListener('submit',e=>{e.preventDefault();const name=$('#wallName').value.trim()||'이름 없는 손님',message=$('#wallText').value.trim();if(!message)return;const posts=JSON.parse(localStorage.getItem('bd-wall')||'[]');posts.unshift({name,message,time:new Date().toLocaleDateString('ko-KR')});localStorage.setItem('bd-wall',JSON.stringify(posts.slice(0,40)));renderWall();wallForm.reset();});
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderWall(){const posts=JSON.parse(localStorage.getItem('bd-wall')||'[]');$('#wallPosts').innerHTML=posts.length?posts.map(x=>`<article class="wall-post"><b>${esc(x.name)}</b><p>${esc(x.message)}</p><small>${esc(x.time)}</small></article>`).join(''):'<p>아직 첫 낙서가 없습니다.</p>';}renderWall();
