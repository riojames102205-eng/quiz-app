const questions=[
  {q:"What does HTML stand for?", options:["Hyper Text Markup Language","High Tech Modern Language","Hyper Transfer Markup Language","Home Tool Markup Language"], a:0},
  {q:"Which language adds interactivity to websites?", options:["HTML","CSS","JavaScript","Python"], a:2},
  {q:"What does CSS control?", options:["Database","Styling and layout","Server logic","Hardware"], a:1},
  {q:"Which tag is used for JavaScript?", options:["<js>","<script>","<code>","<java>"], a:1},
  {q:"What is the correct way to select an ID in CSS?", options:[".myId","#myId","*myId","myId"], a:1}
];
let idx=0, score=0;
const qEl=document.getElementById('question');
const optEl=document.getElementById('options');
const resultEl=document.getElementById('result');
const scoreEl=document.getElementById('score');
const nextBtn=document.getElementById('nextBtn');
const restartBtn=document.getElementById('restartBtn');
const progress=document.getElementById('progress');

function showQuestion(){
  const curr=questions[idx];
  qEl.textContent=`${idx+1}. ${curr.q}`;
  optEl.innerHTML='';
  resultEl.textContent='';
  nextBtn.style.display='none';
  progress.style.setProperty('--w', `${(idx/questions.length)*100}%`);
  curr.options.forEach((opt,i)=>{
    const b=document.createElement('button');
    b.className='option';
    b.textContent=opt;
    b.onclick=()=>check(i,b);
    optEl.appendChild(b);
  });
  scoreEl.textContent=`Score: ${score} / ${questions.length}`;
}

function check(i, btn){
  const curr=questions[idx];
  const buttons=optEl.querySelectorAll('.option');
  buttons.forEach(b=>b.style.pointerEvents='none');
  if(i===curr.a){ btn.classList.add('correct'); resultEl.textContent='Correct!'; resultEl.style.color='#16a34a'; score++; }
  else { btn.classList.add('wrong'); buttons[curr.a].classList.add('correct'); resultEl.textContent='Wrong!'; resultEl.style.color='#ef4444'; }
  scoreEl.textContent=`Score: ${score} / ${questions.length}`;
  if(idx < questions.length-1){ nextBtn.style.display='inline-block'; }
  else { progress.style.setProperty('--w','100%'); restartBtn.style.display='inline-block'; resultEl.textContent+=` Final score: ${score}/${questions.length}`; }
}

nextBtn.onclick=()=>{ idx++; showQuestion(); };
restartBtn.onclick=()=>{ idx=0; score=0; restartBtn.style.display='none'; showQuestion(); };

showQuestion();
