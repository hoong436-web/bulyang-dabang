const $ = (s) => document.querySelector(s);
const menuToggle = $('#menuToggle');
menuToggle.addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
// 1998 date display: fixed fictional project date, not the visitor's system date.
const tracks={1:{title:'강남의 순정',src:'assets/bgm-1.mp3'},2:{title:'홍콩행 편도표',src:'assets/bgm-2.mp3'},3:{title:'그대에게 삐삐를',src:'assets/bgm-3.mp3'}};
const audio=$('#audioPlayer'), play=$('#musicToggle'), select=$('#trackSelect');
function loadTrack(){const t=tracks[select.value];audio.src=t.src;$('#trackTitle').textContent=t.title;}
select.addEventListener('change',()=>{loadTrack();if(!audio.paused)audio.play().catch(()=>{});});
play.addEventListener('click',()=>{if(audio.paused){if(!audio.src)loadTrack();audio.play().then(()=>{play.textContent='Ⅱ';$('#musicStatus').textContent='PLAY';}).catch(()=>{$('#musicStatus').textContent='파일 확인';});}else{audio.pause();play.textContent='▶';$('#musicStatus').textContent='STOP';}});
audio.addEventListener('ended',()=>{play.textContent='▶';$('#musicStatus').textContent='STOP';});
loadTrack();
// Pager and graffiti wall are local browser demos. Replace with authenticated backend before public launch.
const pagerForm=$('#pagerForm');
pagerForm.addEventListener('submit',e=>{e.preventDefault();const number=$('#pagerNumber').value.trim();const message=$('#pagerMessage').value.trim();if(!number||!message)return;const item={number,message,time:new Date().toLocaleString('ko-KR')};const log=JSON.parse(localStorage.getItem('bd-pager-demo')||'[]');log.unshift(item);localStorage.setItem('bd-pager-demo',JSON.stringify(log.slice(0,8)));renderPager();pagerForm.reset();$('#pagerFeedback').textContent='호출을 보냈습니다. (현재 기기 내 시제품 저장)';const light=$('.pager-light');light.style.opacity='1';setTimeout(()=>light.style.opacity='0',1800);});
function renderPager(){const log=JSON.parse(localStorage.getItem('bd-pager-demo')||'[]');$('#pagerLog').innerHTML='<b>최근 호출</b>'+(log.length?log.map(x=>`<p><strong>${escapeHTML(x.number)}</strong> · ${escapeHTML(x.message)} <small>${escapeHTML(x.time)}</small></p>`).join(''):'<p>아직 도착한 호출이 없습니다.</p>');}
const wallForm=$('#wallForm');wallForm.addEventListener('submit',e=>{e.preventDefault();const name=$('#wallName').value.trim()||'이름 없는 손님';const message=$('#wallText').value.trim();if(!message)return;const posts=JSON.parse(localStorage.getItem('bd-wall-demo')||'[]');posts.unshift({name,message,time:new Date().toLocaleDateString('ko-KR')});localStorage.setItem('bd-wall-demo',JSON.stringify(posts.slice(0,30)));renderWall();wallForm.reset();});
function renderWall(){const posts=JSON.parse(localStorage.getItem('bd-wall-demo')||'[]');$('#wallPosts').innerHTML=posts.length?posts.map(x=>`<article class="wall-post"><b>${escapeHTML(x.name)}</b><p>${escapeHTML(x.message)}</p><small>${escapeHTML(x.time)}</small></article>`).join(''):'<p class="wall-empty">아직 첫 낙서가 없습니다. 첫 문장을 남겨주세요.</p>';}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
renderPager();renderWall();
