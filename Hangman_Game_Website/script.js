const wordList = [
  "apple","banana","cherry","dragon","echo","forest","galaxy","harmony","iceberg","jungle",
  "kite","lemon","mountain","nebula","ocean","piano","quartz","rainbow","sunset","tiger",
  "umbrella","volcano","whistle","xylophone","yacht","zebra","anchor","bridge","cloud",
  "desert","engine","feather","glacier","harbor","island","jewel","kayak","lantern","mirror",
  "needle","orbit","planet","quill","river","saddle","temple","unicorn","valley","window",
  "axe","breeze","candle","dolphin","ember","flame","grape","helmet","ink","jacket",
  "keyboard","lighthouse","magnet","net","owl","pebble","quokka","rocket","syrup","tornado",
  "urchin","vortex","wand","xenon","yogurt","zeppelin","alchemy","binary","circuit","data",
  "ether","firewall","gigabyte","hash","input","joystick","kernel","login","malware","node",
  "output","pixel","query","router","server","token","upload","virtual","web","xml",
  "yearn","zenith","agile","brisk","calm","dizzy","eager","fierce","gentle","happy",
  "irate","jolly","keen","livid","mellow","nervous","optimistic","proud","quiet","restless",
  "shy","tense","upbeat","vivid","wistful","xenial","young","zealous","avocado","bacon",
  "croissant","dumpling","eggplant","fudge","ginger","honey","icecream","jam","ketchup","lasagna",
  "mango","noodle","omelet","pancake","quiche","raspberry","sausage","tofu","udon","vanilla"
];

// DOM references
const wordEl = document.getElementById('word');
const keyboardEl = document.getElementById('keyboard');
const livesEl = document.getElementById('lives');
const guessesEl = document.getElementById('guesses');
const messageEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');
const hintBtn = document.getElementById('hint');
const wordLengthEl = document.getElementById('word-length');
const svg = document.getElementById('hangman-svg');
const hmParts = Array.from(svg.querySelectorAll('.hm-part')); // steps 1..6

let chosenWord = '';
let displayArr = [];
let guessed = new Set();
let lives = 6;
let wrong = 0;
let gameOver = false;

function pickWord() {
  chosenWord = wordList[Math.floor(Math.random() * wordList.length)];
  displayArr = Array.from({ length: chosenWord.length }, () => '_');
  guessed.clear();
  lives = 6;
  wrong = 0;
  gameOver = false;
  updateUI();
  message('New word selected — good luck!');
}

function renderWord() {
  wordEl.innerHTML = displayArr
    .map(ch => `<span class="letter">${ch === '_' ? '&nbsp;' : ch}</span>`)
    .join('');
}

function updateUI() {
  renderWord();
  livesEl.textContent = lives;
  guessesEl.textContent = guessed.size;
  wordLengthEl.textContent = chosenWord.length;

  // Update hangman parts
  hmParts.forEach((el, idx) => {
    el.style.opacity = (wrong >= idx + 1) ? 1 : 0;
  });

  // Disable used keys
  Array.from(keyboardEl.children).forEach(btn => {
    const letter = btn.dataset.letter;
    btn.classList.toggle('disabled', guessed.has(letter));
    btn.disabled = guessed.has(letter);
  });

  // Check win/lose
  if (!displayArr.includes('_')) {
    gameOver = true;
    message(`You win! The word was: ${chosenWord.toUpperCase()}`, 'success');
    lockKeyboard();
  } else if (lives <= 0) {
    gameOver = true;
    message(`You lost — the word was: ${chosenWord.toUpperCase()}`, 'danger');
    revealWord();
    lockKeyboard();
  }
}

function message(text, type) {
  messageEl.textContent = text;
  if (type === 'success') messageEl.style.color = 'var(--success)';
  else if (type === 'danger') messageEl.style.color = 'var(--danger)';
  else messageEl.style.color = 'var(--muted)';
}

function handleGuess(letter) {
  if (gameOver || lives <= 0 || !letter || guessed.has(letter)) return;
  guessed.add(letter);

  if (chosenWord.includes(letter)) {
    for (let i = 0; i < chosenWord.length; i++) {
      if (chosenWord[i] === letter) displayArr[i] = letter;
    }
    message(`Good! '${letter.toUpperCase()}' is in the word.`);
  } else {
    lives -= 1;
    wrong += 1;
    message(`Wrong guess: '${letter.toUpperCase()}'. Lives left: ${lives}`);
  }
  updateUI();
}

function lockKeyboard() {
  Array.from(keyboardEl.children).forEach(btn => {
    btn.disabled = true;
    btn.classList.add('disabled');
  });
}

function revealWord() {
  for (let i = 0; i < chosenWord.length; i++) {
    displayArr[i] = chosenWord[i];
  }
  renderWord();
}

// Build on-screen keyboard
function makeKeyboard() {
  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
  keyboardEl.innerHTML = '';
  letters.forEach(l => {
    const btn = document.createElement('button');
    btn.className = 'key';
    btn.textContent = l.toUpperCase();
    btn.dataset.letter = l;
    btn.addEventListener('click', () => handleGuess(l));
    keyboardEl.appendChild(btn);
  });
}

// Physical keyboard support
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (/^[a-z]$/.test(k)) {
    handleGuess(k);
  } else if (k === 'enter' && gameOver) {
    pickWord();
  }
});

// Hint: reveal one unrevealed letter (costs 1 life)
hintBtn.addEventListener('click', () => {
  if (gameOver) return;
  if (lives <= 1) {
    message('Not enough lives for a hint.');
    return;
  }

  const hiddenIndexes = displayArr
    .map((c, i) => (c === '_' ? i : -1))
    .filter(i => i !== -1);

  if (hiddenIndexes.length === 0) return;

  const idx = hiddenIndexes[Math.floor(Math.random() * hiddenIndexes.length)];
  const letter = chosenWord[idx];

  for (let i = 0; i < chosenWord.length; i++) {
    if (chosenWord[i] === letter) displayArr[i] = letter;
  }

  lives -= 1;
  wrong += 1;
  guessed.add(letter);
  message(`Hint used: revealed '${letter.toUpperCase()}' (cost: 1 life).`);
  updateUI();
});

restartBtn.addEventListener('click', () => pickWord());

// Initialize game
makeKeyboard();
pickWord();