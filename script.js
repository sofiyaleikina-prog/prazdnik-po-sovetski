const screens = [...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo(0,0)}
document.getElementById('startBtn').addEventListener('click',()=>show('menu'));
document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click',()=>show('home')));
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',()=>show('menu')));
document.querySelectorAll('[data-round]').forEach(b=>b.addEventListener('click',()=>{show(b.dataset.round);if(b.dataset.round==='time')buildTimeBoard()}));

// Наполним заданиями позже: здесь можно будет заменить тексты, ответы и добавить свои видео.
const filmTasks = [
  {title:'Задание 1 — добавим позже', clue:'Сюда вставим кадр или подсказку из твоего сценария.', answer:'Ответ добавим позже.'}
];
let filmIndex=0;
function renderFilm(){const t=filmTasks[filmIndex%filmTasks.length];document.getElementById('filmCount').textContent=filmIndex+1;document.getElementById('filmTitle').textContent=t.title;document.getElementById('filmClue').textContent=t.clue;document.getElementById('filmAnswer').textContent=t.answer;document.getElementById('filmAnswer').classList.add('hidden')}
document.getElementById('showFilmAnswer').addEventListener('click',()=>document.getElementById('filmAnswer').classList.toggle('hidden'));
document.getElementById('nextFilm').addEventListener('click',()=>{filmIndex++;renderFilm()});renderFilm();

const timeTasks = Array.from({length:15},(_,i)=>({prompt:`Музыкальное задание ${i+1} — добавим позже`,answer:'Год добавим позже.'}));
let selectedTime=-1;
function buildTimeBoard(){const board=document.getElementById('timeBoard');if(board.dataset.ready)return;board.dataset.ready='1';timeTasks.forEach((task,i)=>{const b=document.createElement('button');b.className='time-cell';b.textContent=i+1;b.addEventListener('click',()=>openTimeTask(i,b));board.appendChild(b)})}
function openTimeTask(i,button){selectedTime=i;document.getElementById('timeTag').textContent=`ЯЧЕЙКА ${i+1}`;document.getElementById('timePrompt').textContent=timeTasks[i].prompt;document.getElementById('timeAnswer').textContent=timeTasks[i].answer;document.getElementById('timeAnswer').classList.add('hidden');document.getElementById('timeQuestion').classList.remove('hidden');document.querySelectorAll('.time-cell').forEach(x=>x.classList.remove('selected'));button.classList.add('selected')}
document.getElementById('showTimeAnswer').addEventListener('click',()=>document.getElementById('timeAnswer').classList.toggle('hidden'));
