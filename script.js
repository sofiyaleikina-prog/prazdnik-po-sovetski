const screens = [...document.querySelectorAll('.screen')];
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let musicEnabled = true;
function startMusic(){if(!musicEnabled)return;music.play().catch(()=>{});}
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo(0,0);if(id!=='home')startMusic();}
document.getElementById('startBtn').addEventListener('click',()=>{startMusic();show('menu')});
musicToggle.addEventListener('click',()=>{musicEnabled=!musicEnabled;if(musicEnabled){startMusic();musicToggle.textContent='♫';musicToggle.setAttribute('aria-label','Выключить музыку')}else{music.pause();musicToggle.textContent='♪';musicToggle.setAttribute('aria-label','Включить музыку')}});
document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click',()=>show('home')));
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',()=>show('menu')));
document.querySelectorAll('[data-round]').forEach(b=>b.addEventListener('click',()=>{show(b.dataset.round);if(b.dataset.round==='time')buildTimeBoard()}));
// Snowfall on the title screen.
const snowLayer=document.getElementById('snowLayer');
for(let i=0;i<55;i++){const flake=document.createElement('span');flake.className='snowflake';flake.textContent=['❄','✦','·'][i%3];flake.style.left=(Math.random()*100)+'%';flake.style.animationDuration=(7+Math.random()*11)+'s';flake.style.animationDelay=(-Math.random()*18)+'s';flake.style.setProperty('--drift',((Math.random()*90)-45)+'px');flake.style.opacity=(.35+Math.random()*.65).toFixed(2);snowLayer.appendChild(flake)}
// Pause background music whenever a video is played; resume it when playback ends.
document.addEventListener('play',e=>{if(e.target instanceof HTMLVideoElement)music.pause()},true);
document.addEventListener('pause',e=>{if(e.target instanceof HTMLVideoElement)startMusic()},true);
document.addEventListener('ended',e=>{if(e.target instanceof HTMLVideoElement)startMusic()},true);
// Placeholder film structure: three films, each will later receive three flip cards.
const filmTasks=[
 {title:'Первый фильм — добавим позже',clue:'Три карточки с уликами появятся здесь.'},
 {title:'Второй фильм — добавим позже',clue:'После первого фильма откроется новый набор из трёх карточек.'},
 {title:'Третий фильм — добавим позже',clue:'Последний набор улик для финального фильма.'}
];
let filmIndex=0;
function renderFilm(){const t=filmTasks[filmIndex];document.getElementById('filmCount').textContent=filmIndex+1;document.getElementById('filmTitle').textContent=t.title;document.getElementById('filmClue').textContent=t.clue;document.getElementById('filmAnswer').textContent='Ответ добавим после выбора фильмов.';document.getElementById('filmAnswer').classList.add('hidden');document.getElementById('nextFilm').textContent=filmIndex===2?'К РАУНДАМ':'СЛЕДУЮЩИЙ ФИЛЬМ →';}
document.getElementById('showFilmAnswer').addEventListener('click',()=>document.getElementById('filmAnswer').classList.toggle('hidden'));
document.getElementById('nextFilm').addEventListener('click',()=>{if(filmIndex<2){filmIndex++;renderFilm()}else show('menu')});renderFilm();
const timeTasks=Array.from({length:3},(_,i)=>({prompt:`Клип ${i+1} — добавим позже`,answer:'Год выхода песни добавим позже.'}));
function buildTimeBoard(){const board=document.getElementById('timeBoard');if(board.dataset.ready)return;board.dataset.ready='1';timeTasks.forEach((task,i)=>{const b=document.createElement('button');b.className='time-cell';b.textContent=i+1;b.setAttribute('aria-label',`Кассета ${i+1}`);b.addEventListener('click',()=>openTimeTask(i,b));board.appendChild(b)})}
function openTimeTask(i,button){document.getElementById('timeTag').textContent=`КАССЕТА ${i+1}`;document.getElementById('timePrompt').textContent=timeTasks[i].prompt;document.getElementById('timeAnswer').textContent=timeTasks[i].answer;document.getElementById('timeAnswer').classList.add('hidden');document.getElementById('timeQuestion').classList.remove('hidden');document.querySelectorAll('.time-cell').forEach(x=>x.classList.remove('selected'));button.classList.add('selected')}
document.getElementById('showTimeAnswer').addEventListener('click',()=>document.getElementById('timeAnswer').classList.toggle('hidden'));
