const pools={
  fun:[
    {q:"Octopuses have how many hearts?", options:["1","2","3","4"], a:2, fact:"Fun fact: Two pump blood to the gills, one pumps to the rest of the body!"},
    {q:"Honey never spoils. True or false?", options:["True","False"], a:0, fact:"Archaeologists found 3,000-year-old honey in Egyptian tombs still edible!"},
    {q:"Which planet has the most moons?", options:["Jupiter","Saturn","Mars","Neptune"], a:1, fact:"Saturn has 146 moons — more than any other planet!"},
    {q:"Bananas grow on trees or herbs?", options:["Trees","Herbs","Shrubs","Vines"], a:1, fact:"Bananas grow on the world's largest herb!"},
    {q:"How many noses does a slug have?", options:["1","2","4","0"], a:2, fact:"Slugs have 4 noses to smell!"},
    {q:"Wombat poop is what shape?", options:["Round","Cube","Triangle","Star"], a:1, fact:"Wombats make cube-shaped poop to mark territory!"}
  ],
  general:[
    {q:"What is the most spoken language in the world?", options:["English","Mandarin","Spanish","Hindi"], a:1, fact:"Mandarin has ~920M native speakers!"},
    {q:"Which ocean is the largest?", options:["Atlantic","Indian","Pacific","Arctic"], a:2, fact:"Pacific covers 30% of Earth's surface!"},
    {q:"How many continents are there?", options:["5","6","7","8"], a:2, fact:"7 continents — if you count Antarctica!"},
    {q:"What year did the internet become public?", options:["1985","1991","1995","2000"], a:1, fact:"The World Wide Web went public on Aug 6, 1991!"},
    {q:"Which animal sleeps standing up?", options:["Horse","Cat","Dog","Rabbit"], a:0, fact:"Horses lock their legs to sleep standing!"},
    {q:"What is the hardest natural substance?", options:["Gold","Iron","Diamond","Quartz"], a:2, fact:"Diamond scores 10 on the Mohs hardness scale!"}
  ],
  science:[
    {q:"Light from the Sun takes how long to reach Earth?", options:["8 seconds","8 minutes","8 hours","8 days"], a:1, fact:"Sunlight travels 150 million km in ~8 minutes 20 seconds!"},
    {q:"Humans share ~60% DNA with bananas. True?", options:["True","False"], a:0, fact:"True! We share 60% DNA with bananas and 96% with chimps."},
    {q:"Water can boil and freeze at the same time?", options:["Yes","No"], a:0, fact:"At the triple point (0.01°C, 0.006 atm) it does!"},
    {q:"Which element has symbol Au?", options:["Silver","Gold","Aluminum","Argon"], a:1, fact:"Au comes from Latin 'aurum' meaning gold!"},
    {q:"How many bones in the human body?", options:["106","206","306","406"], a:1, fact:"206 bones — babies have ~270!"},
    {q:"Sound travels faster in water than air?", options:["True","False"], a:0, fact:"~4x faster in water!"}
  ]
};

let questions=[], idx=0, score=0, currentCat='fun';
const catSelect=document.getElementById('categorySelect');
const quizArea=document.getElementById('quizArea');
const qEl=document.getElementById('question');
const optEl=document.getElementById('options');
const resultEl=document.getElementById('result');
const scoreEl=document.getElementById('score');
const nextBtn=document.getElementById('nextBtn');
const restartBtn=document.getElementById('restartBtn');
const changeCatBtn=document.getElementById('changeCatBtn');
const progress=document.getElementById('progress');

function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; }
  return arr;
}

function prepareQuestions(pool){
  const copy = pool.map(q=>({q:q.q, options:[...q.options], a:q.a, fact:q.fact}));
  shuffle(copy);
  copy.forEach(q=>{
    const correct = q.options[q.a];
    shuffle(q.options);
    q.a = q.options.indexOf(correct);
  });
  return copy;
}

function startCategory(cat){
  currentCat = cat;
  questions = prepareQuestions(pools[cat]);
  idx=0; score=0;
  catSelect.style.display='none';
  quizArea.style.display='block';
  restartBtn.style.display='none';
  changeCatBtn.style.display='none';
  showQuestion();
}

function showQuestion(){
  const curr=questions[idx];
  qEl.textContent=`${idx+1}. ${curr.q}`;
  optEl.innerHTML='';
  resultEl.innerHTML='';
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
  let html='';
  if(i===curr.a){
    btn.classList.add('correct');
    html=`<span style="color:#16a34a">✓ Correct!</span>`;
    score++;
  } else {
    btn.classList.add('wrong'); buttons[curr.a].classList.add('correct');
    html=`<span style="color:#ef4444">✗ Wrong!</span>`;
  }
  html+=`<div style="margin-top:8px;padding:10px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;color:#334155;font-size:13px">💡 ${curr.fact}</div>`;
  resultEl.innerHTML=html;
  scoreEl.textContent=`Score: ${score} / ${questions.length}`;
  if(idx < questions.length-1){ nextBtn.style.display='inline-block'; }
  else {
    progress.style.setProperty('--w','100%');
    restartBtn.style.display='inline-block';
    changeCatBtn.style.display='inline-block';
    const pct=Math.round(score/questions.length*100);
    let msg = pct===100 ? '🎉 Perfect!' : pct>=60 ? '👏 Nice job!' : '💪 Keep trying!';
    resultEl.innerHTML+=`<div style="margin-top:10px;font-weight:700;color:#7c3aed">${msg} Final: ${score}/${questions.length} (${pct}%)</div>`;
  }
}

nextBtn.onclick=()=>{ idx++; showQuestion(); };
restartBtn.onclick=()=>{
  questions = prepareQuestions(pools[currentCat]);
  idx=0; score=0; restartBtn.style.display='none'; changeCatBtn.style.display='none'; showQuestion();
};
changeCatBtn.onclick=()=>{
  quizArea.style.display='none';
  catSelect.style.display='grid';
  progress.style.setProperty('--w','0%');
};

document.querySelectorAll('.cat-btn').forEach(b=> b.onclick=()=> startCategory(b.dataset.category));
