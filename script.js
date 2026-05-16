const questions = [
  {
    question: '日本の国鳥はどれですか？',
    choices: ['鶴（ツル）', '鷹（タカ）', '雉（キジ）', '鷺（サギ）'],
    answer: 2,
    explanation: '雉（キジ）は1947年に日本の国鳥に指定されました。'
  },
  {
    question: '「吾輩は猫である」を書いた作家は誰ですか？',
    choices: ['太宰治', '夏目漱石', '芥川龍之介', '川端康成'],
    answer: 1,
    explanation: '夏目漱石が1905年に発表した長編小説です。'
  },
  {
    question: '水の化学式はどれですか？',
    choices: ['CO₂', 'NaCl', 'O₂', 'H₂O'],
    answer: 3,
    explanation: '水（H₂O）は水素原子2つと酸素原子1つで構成されます。'
  },
  {
    question: '日本で最も長い川はどれですか？',
    choices: ['利根川', '信濃川', '木曽川', '石狩川'],
    answer: 1,
    explanation: '信濃川は全長367kmで、日本一長い川です。'
  },
  {
    question: 'オリンピックの五輪の輪の数はいくつですか？',
    choices: ['3', '4', '5', '6'],
    answer: 2,
    explanation: '5つの輪はアフリカ・アメリカ・アジア・ヨーロッパ・オセアニアの5大陸を表しています。'
  },
  {
    question: '太陽系で最も大きな惑星はどれですか？',
    choices: ['土星', '天王星', '木星', '海王星'],
    answer: 2,
    explanation: '木星は直径が地球の約11倍、質量は太陽系の全惑星の合計の2倍以上あります。'
  },
  {
    question: '世界で最も高い山はどれですか？',
    choices: ['K2', 'エベレスト', 'マッキンリー', 'モンブラン'],
    answer: 1,
    explanation: 'エベレスト（チョモランマ）は標高8,849mで世界最高峰です。'
  },
  {
    question: '日本の都道府県の数はいくつですか？',
    choices: ['45', '46', '47', '48'],
    answer: 2,
    explanation: '日本は1都1道2府43県の計47都道府県で構成されています。'
  },
  {
    question: '「源氏物語」を書いたのは誰ですか？',
    choices: ['清少納言', '紫式部', '和泉式部', '小野小町'],
    answer: 1,
    explanation: '紫式部が平安時代（11世紀初頭）に書いた世界最古級の長編小説です。'
  },
  {
    question: '光の速さに最も近いものはどれですか？',
    choices: ['約30万km/秒', '約3万km/秒', '約300km/秒', '約30km/秒'],
    answer: 0,
    explanation: '光の速さは真空中で約299,792km/秒（約30万km/秒）です。'
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;
let chartInstance = null;

const questionText = document.getElementById('question-text');
const choicesEl = document.getElementById('choices');
const feedbackEl = document.getElementById('feedback');
const btnNext = document.getElementById('btn-next');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const resultScore = document.getElementById('result-score');
const resultComment = document.getElementById('result-comment');
const resultEmoji = document.getElementById('result-emoji');
const btnRetry = document.getElementById('btn-retry');

function loadQuestion() {
  answered = false;
  const q = questions[currentIndex];
  const total = questions.length;

  progressText.textContent = `問題 ${currentIndex + 1} / ${total}`;
  progressBar.style.width = `${((currentIndex) / total) * 100}%`;

  questionText.textContent = q.question;
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  btnNext.style.display = 'none';

  choicesEl.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll('.choice-btn');

  buttons.forEach(btn => (btn.disabled = true));

  if (selectedIndex === q.answer) {
    score++;
    buttons[selectedIndex].classList.add('correct');
    feedbackEl.textContent = `⭕ 正解！　${q.explanation}`;
    feedbackEl.className = 'feedback correct';
  } else {
    buttons[selectedIndex].classList.add('incorrect');
    buttons[q.answer].classList.add('correct');
    feedbackEl.textContent = `❌ 不正解。正解は「${q.choices[q.answer]}」です。　${q.explanation}`;
    feedbackEl.className = 'feedback incorrect';
  }

  const isLast = currentIndex === questions.length - 1;
  btnNext.textContent = isLast ? '結果を見る' : '次の問題へ →';
  btnNext.style.display = 'block';
}

btnNext.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResult();
  } else {
    loadQuestion();
  }
});

function showResult() {
  quizScreen.style.display = 'none';
  resultScreen.style.display = 'block';

  const total = questions.length;
  resultScore.textContent = `${total}問中 ${score}問 正解`;

  let emoji, comment;
  if (score === total) {
    emoji = '🏆';
    comment = '満点！素晴らしい結果です！';
  } else if (score >= total * 0.8) {
    emoji = '😊';
    comment = 'よくできました！あと少しで満点です。';
  } else if (score >= total * 0.6) {
    emoji = '🙂';
    comment = 'なかなかです。もう一度挑戦してみましょう！';
  } else {
    emoji = '😅';
    comment = 'まだまだ伸びしろがあります。がんばりましょう！';
  }

  resultEmoji.textContent = emoji;
  resultComment.textContent = comment;

  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(document.getElementById('score-chart'), {
    type: 'bar',
    data: {
      labels: ['正解', '不正解'],
      datasets: [{
        data: [score, total - score],
        backgroundColor: ['rgba(104, 211, 145, 0.7)', 'rgba(252, 129, 129, 0.7)'],
        borderColor: ['#38a169', '#e53e3e'],
        borderWidth: 2,
        borderRadius: 8,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.raw}問`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: total,
          ticks: { stepSize: 1 },
          grid: { color: '#e2e8f0' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

btnRetry.addEventListener('click', () => {
  currentIndex = 0;
  score = 0;
  answered = false;
  quizScreen.style.display = 'block';
  resultScreen.style.display = 'none';
  loadQuestion();
});

loadQuestion();
