// ===================== BUTTERFLY DATA =====================
const butterflies = [
  {
    type: 'intro',
    question: 'Welcome to the Memory Forest 🌿\n\nSolve each butterfly to unlock memories and reveal a hidden message.\n\nType your answer and press Submit!\n\nFirst up: What is your favourite colour?',
    answers: ['green','groen'],
    reward: null
  },
  {
    type: 'word',
    question: 'Who is the duif? 🕊️',
    answers: ['asmaa','asma'],
    reward: 'YOU'
  },
  {
    type: 'word',
    question: 'Fill in the blank:\nMens moet somtyds so bietjie ____ werk',
    answers: ['live'],
    reward: 'DAD'
  },
  {
    type: 'word',
    question: 'What time (an hour) is the best hour?',
    answers: ['6','six','6 uur','ses','ses uur'],
    reward: 'IS'
  },
  {
    type: 'quote',
    question: "Whos nickname was sekerataris bene?",
    answers: ['nashiya'],
    reward: 'Open your arms to change but do not let go of your values'
  },
  {
    type: 'word',
    question: 'Fill in the blank:\nLos jou ____ hou vas did swing',
    answers: ['hare','hair'],
    reward: 'OF'
  },
  {
    type: 'image',
    question: 'What type of tin makes a good toilet pot? 🚽',
    answers: ['coffee','coffee tin','ricoffy','ricoffy tin','koffie'],
    reward: 'surprises/mochi.jpg'
  },
  {
    type: 'quote',
    question: 'Fill in the blank:\nMy maag sit in my ____',
    answers: ['rug','back'],
    reward: 'Moenie roer aan kak nie'
  },
  {
    type: 'word',
    question: "What doesn't feel too good?\nMy ____",
    answers: ['tummy','maag','stomach','tum'],
    reward: 'HE'
  },
  {
    type: 'decoy',
    question: 'What is the square root of pi?',
    answers: ['1.77','1.7724','1.772','1.7'],
    reward: 'LOST'
  },
  {
    type: 'image',
    question: 'Watter bakkie? Watter bakkie? 😭',
    answers: ['my gat bak wat ek in kak','my gatbak wat ek in kak','gatbak','gat bak','my gat'],
    reward: 'surprises/allblack.jpg'
  },
  {
    type: 'quote',
    question: 'What was hidden under the bed that was stolen? 👀',
    answers: ['ferrero rocher','ferrero','ferrero rochee','ferrerro'],
    reward: 'Listening is a skill and it also disciplines you'
  },
  {
    type: 'video',
    question: 'What was the dajaal song?\nHint: One ____',
    answers: ['one night only','night only','one night'],
    reward: 'surprises/lele.mp4'
  },
  {
    type: 'image',
    question: 'What was the name of the cat you threw away? 😹',
    answers: ['nermal','nermals','nermels'],
    reward: 'surprises/boba.jpg'
  },
  {
    type: 'decoy',
    question: 'Who is Mandy? Mandy cant go to events.',
    answers: ['moustache','mustache','snor'],
    reward: 'SILENCE'
  },
  {
    type: 'quote',
    question: 'Who hid in your shower? 🚿',
    answers: ['nashiya'],
    reward: 'Alles gaan uitwerk aan die einde'
  },
  {
    type: 'quote',
    question: 'What was written on the red sticker on the cressida?',
    answers: ['i fed a hungry child today have you','i fed a hungry child today','fed a hungry child','hungry child'],
    reward: 'Blommetjie verruil'
  },
  {
    type: 'decoy',
    question: 'What was the animal someone wanted to light on fire? 🔥',
    answers: ['slak','slug','snail'],
    reward: 'ECHO'
  },
  {
    type: 'image',
    question: "Whos bicycle did we all ride as kids? 🚲",
    answers: ['laamie','lamie','lami'],
    reward: 'surprises/takkies.jpg'
  },
  {
    type: 'word',
    question: 'Fill in the blank:\nMaar aunty ek ____ (river)',
    answers: ['wil'],
    reward: 'PROBABLY'
  },
  {
    type: 'quote',
    question: 'Give the phrase for when we were late for suhoor 🌙',
    answers: ['gryp wat julle kan kry','gryp wat kan kry','gryp'],
    reward: 'Womp Womp Nothing to see here'
  },
  {
    type: 'video',
    question: 'Complete the phrase:\nEk wil net n ____ he',
    answers: ['deur','door'],
    reward: 'surprises/bmw.mp4'
  },
  {
    type: 'image',
    question: 'What item did Asmaa throw in the fire of oupa? 🔥',
    answers: ['fez','fes','fez hat'],
    reward: 'surprises/covid.jpg'
  },
  {
    type: 'quote',
    question: 'What soapie played on SABC 2 at 6:30 on a weekday?',
    answers: ['7de laan','7delaan','sewende laan','7de'],
    reward: 'Jared poep en hou sy hol vas'
  },
  {
    type: 'word',
    question: 'Did dad like peppers? Yes or No',
    answers: ['no','nee','nope'],
    reward: 'NEVER'
  },
  {
    type: 'image',
    question: 'How much did it cost to rent a NEW movie at Kashiefa Hindleys family video store?',
    answers: ['r20','20','twenty','twintig','r 20'],
    reward: 'surprises/eid.jpg'
  },
  {
    type: 'quote',
    question: 'What type of fruit did Aunty Maya keep in her car? Just the type. 🍎',
    answers: ['apple','appel'],
    reward: 'Groen'
  },
  {
    type: 'word',
    question: 'What colour halls sweets did Aunty Maya like?',
    answers: ['red','rooi','rood'],
    reward: 'FORGET'
  },
  {
    type: 'image',
    question: 'What show was on TV when Abubakar came to visit on a Wednesday?',
    answers: ['law and order','law & order','law order'],
    reward: 'surprises/free.jpg'
  },
  {
    type: 'quote',
    question: 'What was the fruit that dad liked? Not watermelon. 🌿',
    answers: ['pruim','plum','plom'],
    reward: 'Jy hoef vir niemand agteruit te staan nie'
  },
  {
    type: 'word',
    question: 'Who sang the off-key version of Im Alive? 🎤',
    answers: ['kauthar','kautar','kauthard'],
    reward: 'WANT'
  },
  {
    type: 'decoy',
    question: 'What was the name of the dog that almost attacked you?',
    answers: ['taurus','toros','tauras'],
    reward: 'WANDER'
  },
  {
    type: 'image',
    question: 'What bakery has pink boxes? 🩷',
    answers: ['limnos','limnoss','lumnos'],
    reward: 'surprises/freesitting.jpg'
  },
  {
    type: 'quote',
    question: 'Which fisheries had the best fish? #middle cut 🐟',
    answers: ['kariba','kareba'],
    reward: 'Maak vir jouself n Golden Moment'
  },
  {
    type: 'decoy',
    question: 'What did The Liems swim with on holiday? Two ___',
    answers: ['balls','balle','bal'],
    reward: 'MAYBE'
  },
  {
    type: 'word',
    question: "What was your mark for the project strategy and leadership assignment? ____%",
    answers: ['83','eighty three','eighty-three'],
    reward: "DOESN'T"
  },
  {
    type: 'decoy',
    question: 'When is the next leap year?',
    answers: ['2028'],
    reward: 'DISTANT'
  },
  {
    type: 'quote',
    question: 'Fill in the blank:\nVerily with hardship comes ____',
    answers: ['ease','mak','maklik'],
    reward: 'Blaas hulle koud'
  },
  {
    type: 'image',
    question: 'Complete the song title:\nJol in jou ____ in 🎵',
    answers: ['poes'],
    reward: 'surprises/rapt.jpg'
  },
  {
    type: 'image',
    question: 'Bak julle, julle russians met julle chips? 🍟',
    answers: ['ja','yes','yebo','ya'],
    reward: 'surprises/train.jpg'
  },
  {
    type: 'final',
    question: 'Last one. What is the full name of TB — the disease?',
    answers: ['tuberculosis','tubercolosis','tuberculossis','tuberkulos'],
    reward: 'PROUD'
  }
];

// ===================== STATE =====================
let currentId = null;
let rewardPending = null;
let rewardIdPending = null;
const solved = new Set();
const positions = {};
const flying = new Set();

// ===================== GRID LAYOUT =====================
function getPosition(index) {
  const cols = 8;
  const col = index % cols;
  const row = Math.floor(index / cols);
  const totalRows = Math.ceil(41 / cols);

  const xPad = 8;
  const yPad = 12;
  const xRange = 100 - xPad * 2;
  const yRange = 78 - yPad * 2;

  const jitterX = (Math.random() - 0.5) * 6;
  const jitterY = (Math.random() - 0.5) * 5;

  const x = xPad + (col / (cols - 1)) * xRange + jitterX;
  const y = yPad + (row / (totalRows - 1)) * yRange + jitterY;

  return {
    x: Math.max(4, Math.min(94, x)),
    y: Math.max(8, Math.min(84, y))
  };
}

// ===================== INIT =====================
function init() {
  const forest = document.getElementById('forest');

  butterflies.forEach((b, index) => {
    const i = index + 1;
    const pos = getPosition(index);
    positions[i] = pos;

    const wrapper = document.createElement('div');
    wrapper.className = 'b-wrapper';
    wrapper.id = `wrapper${i}`;
    wrapper.style.position = 'absolute';
    wrapper.style.left = pos.x + 'vw';
    wrapper.style.top = pos.y + 'vh';
    wrapper.style.zIndex = 2;

    const img = document.createElement('img');
    img.src = `butterflies/b${i}.jpg`;
    img.className = 'butterfly' + (i === 1 ? '' : ' locked');
    img.id = `b${i}`;
    img.style.setProperty('--fd', (3 + Math.random() * 2.5) + 's');
    img.style.setProperty('--dl', (Math.random() * 3) + 's');
    img.alt = `Butterfly ${i}`;
    img.onerror = () => { img.src = `butterflies/b${i}.png`; };

    const num = document.createElement('div');
    num.className = 'b-num';
    num.textContent = i;

    // ✅ FIXED CLICK HANDLER (properly closed)
    img.addEventListener('click', () => {
  if (img.classList.contains('locked')) {
    shakeLocked(img);
    return;
  }

  if (solved.has(i)) return;
  if (flying.has(i)) return;

  // 🌿 TURN ON FOCUS MODE (blur forest immediately)
  document.getElementById('forest').classList.add('forest-dim');

  flying.add(i);
  openQuestion(i);
});
    wrapper.appendChild(img);
    wrapper.appendChild(num);
    forest.appendChild(wrapper);
  });

  // ===================== LEAVES (OUTSIDE LOOP) =====================
  const lc = document.getElementById('leavesContainer');
  ['🍃','🌿','🍀','🌱','🌸'].forEach(e => {
    for (let j = 0; j < 3; j++) {
      const l = document.createElement('span');
      l.className = 'leaf';
      l.textContent = e;
      l.style.left = Math.random() * 100 + 'vw';
      l.style.animationDuration = (10 + Math.random() * 14) + 's';
      l.style.animationDelay = (Math.random() * 12) + 's';
      l.style.fontSize = (13 + Math.random() * 14) + 'px';
      lc.appendChild(l);
    }
  });

  // ===================== BALLOONS =====================
  const bc = document.getElementById('balloonsContainer');
  const cols2 = ['#ff6eb4','#ffd36e','#a8e6cf','#c9a8e0','#ff9f7f','#7ec8e3','#b5ead7'];

  for (let i = 0; i < 7; i++) {
    const bal = document.createElement('div');
    bal.className = 'balloon';
    bal.style.background = cols2[i % cols2.length];
    bal.style.left = (5 + Math.random() * 90) + 'vw';
    bal.style.animationDuration = (10 + Math.random() * 10) + 's';
    bal.style.animationDelay = (Math.random() * 10) + 's';
    bc.appendChild(bal);
  }
}

// ===================== OPEN QUESTION =====================
function openQuestion(id) {
  currentId = id;
  const b = butterflies[id - 1];
  const img = document.getElementById(`b${id}`);
if (img) {
  const rect = img.getBoundingClientRect();
  img.style.position = 'fixed';
img.style.left = rect.left + 'px';
img.style.top = rect.top + 'px';
const start = {
  x: rect.left + rect.width / 2,
  y: rect.top + rect.height / 2
};

  const center = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
  };

  const dx = center.x - start.x;
  const dy = center.y - start.y;

  const length = Math.sqrt(dx * dx + dy * dy) || 1;

  const dirX = dx / length;
  const dirY = dy / length;

  const overshoot = 280;

  const exit = {
    x: center.x + dirX * overshoot,
    y: center.y + dirY * overshoot
  };

  // freeze butterfly
  img.style.position = 'fixed';
  img.style.left = rect.left + 'px';
  img.style.top = rect.top + 'px';
  img.style.width = rect.width + 'px';
  img.style.height = rect.height + 'px';
  img.style.margin = '0';
  img.style.zIndex = '9999';
  img.style.pointerEvents = 'none'; // 🚫 prevents double click spam

  // physics variables (for future upgrade phase)
  img.style.setProperty('--sx', `${start.x}px`);
  img.style.setProperty('--sy', `${start.y}px`);

  img.style.setProperty('--cx', `${center.x}px`);
  img.style.setProperty('--cy', `${center.y}px`);

  img.style.setProperty('--ex', `${exit.x}px`);
  img.style.setProperty('--ey', `${exit.y}px`);

  // FIXED LINE (your original had a broken DOM call)
  img.classList.add('flying-beauty');

  const wrapper = document.getElementById(`wrapper${id}`);
  if (wrapper) wrapper.style.zIndex = '9999';
 
  // release lock after animation window
  setTimeout(() => {
    flying.delete(id);
  }, 1800);
}
  setTimeout(() => {
    document.getElementById('popupNum').textContent = `🦋 butterfly ${id} of 41`;
    document.getElementById('questionText').textContent = b.question;
    document.getElementById('answerInput').value = '';
    document.getElementById('feedbackText').textContent = '';
    document.getElementById('feedbackText').className = '';
    document.getElementById('popup').classList.remove('hidden');
   
    setTimeout(() => document.getElementById('answerInput').focus(), 100);
  }, 4000);
}

// ===================== CLOSE POPUP — no skipping allowed =====================
function closePopup() {
  const input = document.getElementById('answerInput');
  input.style.animation = 'shake 0.4s ease';
  setTimeout(() => { input.style.animation = ''; }, 500);

  document.getElementById('feedbackText').textContent = '🌿 Solve the butterfly to continue...';
  document.getElementById('feedbackText').className = '';
}

// ===================== LEVENSHTEIN =====================
function levenshtein(a, b) {
  const m = [];
  for (let i = 0; i <= b.length; i++) m[i] = [i];
  for (let j = 0; j <= a.length; j++) m[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      m[i][j] = b[i-1] === a[j-1]
        ? m[i-1][j-1]
        : Math.min(m[i-1][j-1]+1, m[i][j-1]+1, m[i-1][j]+1);
    }
  }
  return m[b.length][a.length];
}

function isMatch(input, answers) {
  const clean = input.trim().toLowerCase();
  if (!clean) return false;
  for (const ans of answers) {
    const a = ans.toLowerCase();
    if (clean === a) return true;
    if (clean.includes(a) || a.includes(clean)) return true;
    if (levenshtein(clean, a) <= 2) return true;
  }
  return false;
}

// ===================== SUBMIT =====================
function submitAnswer() {
  const input = document.getElementById('answerInput').value;
  const feedback = document.getElementById('feedbackText');
  const b = butterflies[currentId - 1];

  if (!input.trim()) return;

  if (isMatch(input, b.answers)) {

    feedback.textContent = '✨ The forest understood...';
    feedback.className = '';

    rewardPending = b;
    rewardIdPending = currentId;

    setTimeout(() => {
      document.getElementById('popup').classList.add('hidden');
      processReward(rewardIdPending, rewardPending);

      rewardPending = null;
      rewardIdPending = null;
    }, 800);

  } else {
    feedback.textContent = '💔 oopsie daisy bloutjie geloop';
    feedback.className = 'wrong';
  }
}


document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !document.getElementById('popup').classList.contains('hidden')) {
    submitAnswer();
  }
});

// ===================== PROCESS REWARD =====================
function processReward(id, b) {
  solved.add(id);

  const img = document.getElementById(`b${id}`);
  if (img) img.classList.add('solved');

  if (id < 41) {
    const next = document.getElementById(`b${id + 1}`);
    if (next) next.classList.remove('locked');
  }

  const pos = positions[id];

  if (b.type === 'word') {
  revealWord(b.reward, pos, false);
  addToBar(b.reward, false);

  setTimeout(() => {
    document.getElementById('forest')
      .classList.remove('forest-dim');
  }, 700);

} else if (b.type === 'decoy') {

  revealWord(b.reward, pos, true);

  setTimeout(() => {
    document.getElementById('forest')
      .classList.remove('forest-dim');
  }, 700);

  } else if (b.type === 'image') {
    showImage(b.reward);
  } else if (b.type === 'video') {
    showVideo(b.reward);
  } else if (b.type === 'quote') {
    showQuote(b.reward);
  } else if (b.type === 'intro') {
    showQuote('🌿 The forest welcomes you.\n\nSolve each butterfly in order to reveal the hidden message...');
  } else if (b.type === 'final') {
    triggerFinalReveal();
  }
}

// ===================== SHAKE LOCKED =====================
function shakeLocked(img) {
  img.style.animation = 'shake 0.4s ease';
  setTimeout(() => { img.style.animation = ''; }, 500);
}

// ===================== REVEAL WORD =====================
function revealWord(word, pos, isDecoy) {
  const layer = document.getElementById('wordsLayer');
  const el = document.createElement('div');
  el.className = 'revealed-word' + (isDecoy ? ' decoy' : '');
  el.textContent = word;
  el.style.left = pos.x + 'vw';
  el.style.top = pos.y + 'vh';
  layer.appendChild(el);
}

// ===================== SENTENCE BAR =====================
function addToBar(word, isProud) {
  const bar = document.getElementById('sentenceWords');
  const span = document.createElement('span');
  span.className = 'sentence-word' + (isProud ? ' proud-word' : '');
  span.textContent = word;
  bar.appendChild(span);
}

// ===================== QUOTE POPUP =====================
function showQuote(text) {
  document.getElementById('quoteText').textContent = text;
  document.getElementById('quotePopup').classList.remove('hidden');
}
function closeQuotePopup() {
  document.getElementById('quotePopup').classList.add('hidden');
  document.getElementById('forest').classList.remove('forest-dim');
}

// ===================== IMAGE POPUP =====================
function showImage(src) {
  document.getElementById('popupImage').src = src;
  document.getElementById('imagePopup').classList.remove('hidden');
}
function closeImagePopup() {
  document.getElementById('imagePopup').classList.add('hidden');
  document.getElementById('forest').classList.remove('forest-dim');
}

// ===================== VIDEO POPUP =====================
function showVideo(src) {
  const video = document.getElementById('popupVideo');
  video.src = src;
  document.getElementById('videoPopup').classList.remove('hidden');
  video.play().catch(() => {});
}
function closeVideoPopup() {
  const video = document.getElementById('popupVideo');
  video.pause();
  video.src = '';

  document.getElementById('videoPopup').classList.add('hidden');
  document.getElementById('forest').classList.remove('forest-dim');
}

// ===================== FINAL REVEAL =====================
function triggerFinalReveal() {
  document.getElementById('finalReveal').classList.remove('hidden');

  setTimeout(() => {
    const msg = document.getElementById('finalMessage');
    msg.textContent = '"Your dad is proud of you.\nHe probably doesn\'t want you to forget that."';
    msg.style.transition = 'opacity 2s ease';
    msg.style.opacity = '0';
    setTimeout(() => { msg.style.opacity = '1'; }, 200);

    setTimeout(() => {
      window.location.href = 'final.html';
    }, 5000);
  }, 3000);
}

// ===================== START =====================
init();