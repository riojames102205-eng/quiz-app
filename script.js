const pools={
  fun:[
    {q:"Octopuses have how many hearts?", options:["1","2","3","4"], a:2, fact:"Fun fact: Two pump blood to the gills, one pumps to the rest of the body!"},
    {q:"Honey never spoils. True or false?", options:["True","False"], a:0, fact:"Archaeologists found 3,000-year-old honey in Egyptian tombs still edible!"},
    {q:"Which planet has the most moons?", options:["Jupiter","Saturn","Mars","Neptune"], a:1, fact:"Saturn had 293 confirmed moons as of August 2026!"},
    {q:"Bananas grow on trees or herbs?", options:["Trees","Herbs","Shrubs","Vines"], a:1, fact:"Bananas grow on the world's largest herb!"},
    {q:"What is a group of flamingos called?", options:["A flamboyance","A parliament","A pride","A school"], a:0, fact:"A flamboyance suits them perfectly!"},
    {q:"Wombat poop is what shape?", options:["Round","Cube","Triangle","Star"], a:1, fact:"Wombats make cube-shaped poop to mark territory!"},
    {q:"What colour is a polar bear's skin?", options:["Black", "White", "Pink", "Grey"], a:0, fact:"Black skin sits under its see-through fur."},
    {q:"Which food is botanically a berry?", options:["Banana", "Strawberry", "Raspberry", "Fig"], a:0, fact:"Strawberries are not true berries."},
    {q:"A day on which planet is longer than its year?", options:["Venus", "Mars", "Jupiter", "Earth"], a:0, fact:"Venus spins very slowly."},
    {q:"How many sides does a snowflake usually have?", options:["6", "4", "5", "8"], a:0, fact:"The shape of water ice gives six-fold symmetry."}
  ],
  general:[
    {q:"Which language has the most native speakers?", options:["English","Mandarin","Spanish","Hindi"], a:1, fact:"Mandarin leads in native speakers, while English leads in total speakers."},
    {q:"Which ocean is the largest?", options:["Atlantic","Indian","Pacific","Arctic"], a:2, fact:"Pacific covers 30% of Earth's surface!"},
    {q:"How many continents are there?", options:["5","6","7","8"], a:2, fact:"7 continents — if you count Antarctica!"},
    {q:"What year did the World Wide Web become public?", options:["1985","1991","1995","2000"], a:1, fact:"The Web opened to the public in August 1991!"},
    {q:"Which animal sleeps standing up?", options:["Horse","Cat","Dog","Rabbit"], a:0, fact:"Horses lock their legs to sleep standing!"},
    {q:"What is the hardest natural substance?", options:["Gold","Iron","Diamond","Quartz"], a:2, fact:"Diamond scores 10 on the Mohs hardness scale!"},
    {q:"What is the capital of Japan?", options:["Tokyo", "Kyoto", "Osaka", "Nagoya"], a:0, fact:"Kyoto was the capital before Tokyo."},
    {q:"Who painted the Mona Lisa?", options:["Leonardo da Vinci", "Michelangelo", "Raphael", "Picasso"], a:0, fact:"It hangs in the Louvre in Paris."},
    {q:"What is the longest side of a right triangle called?", options:["Hypotenuse", "Radius", "Median", "Tangent"], a:0, fact:"It is opposite the right angle."},
    {q:"How many days are in a leap year?", options:["366", "364", "365", "367"], a:0, fact:"The extra day is February 29."}
  ],
  science:[
    {q:"Light from the Sun takes how long to reach Earth?", options:["8 seconds","8 minutes","8 hours","8 days"], a:1, fact:"Sunlight travels 150 million km in ~8 minutes 20 seconds!"},
    {q:"Humans share ~60% DNA with bananas. True?", options:["True","False"], a:0, fact:"True! We share 60% DNA with bananas and 96% with chimps."},
    {q:"Water can boil and freeze at the same time?", options:["Yes","No"], a:0, fact:"At the triple point (0.01°C, 0.006 atm) it does!"},
    {q:"Which element has symbol Au?", options:["Silver","Gold","Aluminum","Argon"], a:1, fact:"Au comes from Latin 'aurum' meaning gold!"},
    {q:"How many bones in the human body?", options:["106","206","306","406"], a:1, fact:"206 bones — babies have ~270!"},
    {q:"Sound travels faster in water than air?", options:["True","False"], a:0, fact:"~4x faster in water!"},
    {q:"Which gas do plants absorb to make food?", options:["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], a:0, fact:"Plants release oxygen in return."},
    {q:"Which planet is closest to the Sun?", options:["Mercury", "Venus", "Earth", "Mars"], a:0, fact:"Yet Venus is hotter than Mercury."},
    {q:"What is the chemical formula of water?", options:["H2O", "CO2", "O2", "NaCl"], a:0, fact:"Two hydrogen atoms and one oxygen atom."},
    {q:"Which organ pumps blood around the body?", options:["Heart", "Liver", "Lungs", "Kidney"], a:0, fact:"It beats about 100,000 times a day."}
  ],
  basketball:[
    {q:"How many players per team are on the court?", options:["5", "4", "6", "7"], a:0, fact:"Teams can substitute during stoppages."},
    {q:"Who invented basketball?", options:["James Naismith", "William Morgan", "Walter Camp", "Abner Doubleday"], a:0, fact:"He invented it in 1891."},
    {q:"How high is a regulation rim?", options:["10 feet", "8 feet", "9 feet", "11 feet"], a:0, fact:"That is about 3.05 metres."},
    {q:"How many points is a free throw worth?", options:["1", "2", "3", "4"], a:0, fact:"It is taken without a defender contesting."},
    {q:"How long is the NBA shot clock?", options:["24 seconds", "14 seconds", "30 seconds", "35 seconds"], a:0, fact:"It was introduced in 1954."},
    {q:"How long is one NBA quarter?", options:["12 minutes", "8 minutes", "10 minutes", "15 minutes"], a:0, fact:"FIBA games use 10-minute quarters."},
    {q:"What is it called to dribble again after stopping?", options:["Double dribble", "Travelling", "Goaltending", "Carrying"], a:0, fact:"The other team gets the ball."},
    {q:"What were the first basketball hoops?", options:["Peach baskets", "Metal rings", "Barrels", "Buckets"], a:0, fact:"Someone had to fetch the ball out."},
    {q:"How many points did Wilt Chamberlain score in his record NBA game?", options:["100", "81", "92", "110"], a:0, fact:"He did it in 1962."},
    {q:"Which number is Michael Jordan best known for?", options:["23", "24", "32", "33"], a:0, fact:"He also briefly wore 45."}
  ],
  sports:[
    {q:"How many players does a football (soccer) team field?", options:["11", "9", "10", "12"], a:0, fact:"That includes the goalkeeper."},
    {q:"What does \"love\" mean in tennis?", options:["Zero", "A tie", "Match point", "A fault"], a:0, fact:"Games start at love-all."},
    {q:"How often are the Summer Olympics usually held?", options:["Every 4 years", "Every 2 years", "Every 3 years", "Every 5 years"], a:0, fact:"The 2020 Games were delayed to 2021."},
    {q:"How long is a marathon?", options:["42.195 km", "21 km", "40 km", "50 km"], a:0, fact:"A half marathon is half of this."},
    {q:"Which sport uses a shuttlecock?", options:["Badminton", "Squash", "Tennis", "Table tennis"], a:0, fact:"Smashes can be extremely fast."},
    {q:"In golf, what is one under par called?", options:["Birdie", "Eagle", "Bogey", "Albatross"], a:0, fact:"Two under par is an eagle."},
    {q:"What is a perfect score in ten-pin bowling?", options:["300", "100", "200", "500"], a:0, fact:"It takes 12 strikes in a row."},
    {q:"How many players per side in indoor volleyball?", options:["6", "5", "7", "8"], a:0, fact:"Players rotate positions."},
    {q:"How many strikes make a strikeout in baseball?", options:["3", "2", "4", "5"], a:0, fact:"Four balls give a walk."},
    {q:"Which swimming stroke is usually fastest?", options:["Freestyle", "Butterfly", "Backstroke", "Breaststroke"], a:0, fact:"Swimmers almost always use front crawl."}
  ],
  animals:[
    {q:"What is the largest animal alive?", options:["Blue whale", "Elephant", "Whale shark", "Giraffe"], a:0, fact:"Its heart can weigh well over 100 kg."},
    {q:"What is the fastest land animal?", options:["Cheetah", "Lion", "Horse", "Gazelle"], a:0, fact:"It can pass 90 km/h in a short sprint."},
    {q:"Which mammal can truly fly?", options:["Bat", "Flying squirrel", "Colugo", "Sugar glider"], a:0, fact:"The others only glide."},
    {q:"What is a baby kangaroo called?", options:["Joey", "Calf", "Cub", "Kit"], a:0, fact:"It grows in its mother's pouch."},
    {q:"Which mammal lays eggs?", options:["Platypus", "Dolphin", "Koala", "Otter"], a:0, fact:"Echidnas lay eggs too."},
    {q:"What is a group of crows called?", options:["A murder", "A pack", "A herd", "A pod"], a:0, fact:"A group of ravens is often called an unkindness."},
    {q:"What is the tallest land animal?", options:["Giraffe", "Elephant", "Camel", "Moose"], a:0, fact:"Its neck has seven bones, like yours."},
    {q:"What do giant pandas mostly eat?", options:["Bamboo", "Fish", "Fruit", "Insects"], a:0, fact:"They spend many hours a day eating."},
    {q:"What is a young frog called?", options:["Tadpole", "Fry", "Larvling", "Pup"], a:0, fact:"Tadpoles breathe with gills."},
    {q:"Which land animal has the longest pregnancy?", options:["Elephant", "Giraffe", "Horse", "Rhino"], a:0, fact:"About 22 months for African elephants."}
  ]
};


const $ = id => document.getElementById(id);
const shuffle = a => { for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
let questions = [], idx = 0, score = 0, streak = 0, category = 'fun';

function view(name) {
  $('categorySelect').hidden = name !== 'menu';
  $('quizArea').hidden = name === 'menu';
}
function start(cat) {
  category = cat; idx = score = streak = 0;
  questions = shuffle(pools[cat].map(q => ({...q, options: shuffle([...q.options]), answer: q.options[q.a]})));
  view('quiz'); showQuestion();
}
function status() {
  $('score').textContent = `Score ${score} of ${questions.length}`;
  $('streak').textContent = streak > 1 ? `🔥 ${streak} in a row` : '';
}
function showQuestion() {
  const q = questions[idx];
  $('question').textContent = `${idx+1}. ${q.q}`;
  $('result').textContent = '';
  ['nextBtn','restartBtn','changeCatBtn'].forEach(id => $(id).hidden = true);
  $('bar').style.width = `${idx/questions.length*100}%`;
  $('options').replaceChildren(...q.options.map((text,i) => {
    const b = document.createElement('button');
    b.className = 'option'; b.textContent = text;
    b.style.animationDelay = `${i*80}ms`;
    b.onclick = () => check(b);
    return b;
  }));
  $('card').classList.remove('enter'); void $('card').offsetWidth; $('card').classList.add('enter');
  status();
}
function check(button) {
  const q = questions[idx], right = button.textContent === q.answer;
  document.querySelectorAll('.option').forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add('correct');
  });
  if (right) { score++; streak++; confetti(20); } else { streak = 0; button.classList.add('wrong'); }
  $('result').textContent = `${right ? '✓ Correct!' : '✗ Not quite.'} ${q.fact}`;
  $('bar').style.width = `${(idx+1)/questions.length*100}%`;
  status();
  if (idx < questions.length-1) { $('nextBtn').hidden = false; return; }
  const pct = Math.round(score/questions.length*100);
  let best = pct;
  try { best = Math.max(pct, +localStorage.getItem('best-'+category) || 0); localStorage.setItem('best-'+category, best); } catch {}
  $('result').textContent += ` ${pct === 100 ? '🎉 Perfect!' : pct >= 60 ? '👏 Nice job!' : '💪 Keep trying!'} You got ${pct}%. Your best: ${best}%.`;
  $('restartBtn').hidden = $('changeCatBtn').hidden = false;
  if (pct >= 60) confetti(90);
}
function confetti(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.left = Math.random()*100 + 'vw';
    c.style.background = ['#ff5436','#0f9d8a','#ffc53d','#5b2bd6'][i%4];
    c.style.animationDelay = Math.random()*.4 + 's';
    c.onanimationend = () => c.remove();
    document.body.append(c);
  }
}
$('nextBtn').onclick = () => { idx++; showQuestion(); };
$('restartBtn').onclick = () => start(category);
$('changeCatBtn').onclick = () => view('menu');
document.querySelectorAll('.cat-btn').forEach(b => b.onclick = () => start(b.dataset.category));

const slides = document.querySelectorAll('.slide');
let slide = 0;
function go(step) {
  slide = (slide + step + slides.length) % slides.length;
  slides.forEach((s,i) => s.classList.toggle('on', i === slide));
  $('count').textContent = `${slide+1} of ${slides.length}`;
}
$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'ArrowRight') go(1);
  if (e.key === 'ArrowLeft') go(-1);
  if (!$('quizArea').hidden && /^[1-4]$/.test(e.key)) document.querySelectorAll('.option')[e.key-1]?.click();
});
