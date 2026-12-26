// 問題データ（answer は正解の選択肢の番号。0から数えます）
const questions = [
  {
    question: "日本で一番高い山はどれ？",
    choices: ["北岳", "富士山", "槍ヶ岳", "御嶽山"],
    answer: 1,
  },
  {
    question: "日本で一番長い川はどれ？",
    choices: ["利根川", "石狩川", "信濃川", "木曽川"],
    answer: 2,
  },
  {
    question: "日本で一番面積が大きい都道府県はどこ？",
    choices: ["北海道", "岩手県", "福島県", "長野県"],
    answer: 0,
  },
  {
    question: "日本で一番大きい湖はどれ？",
    choices: ["霞ヶ浦", "サロマ湖", "猪苗代湖", "琵琶湖"],
    answer: 3,
  },
  {
    question: "沖縄県の県庁所在地はどこ？",
    choices: ["那覇市", "沖縄市", "名護市", "浦添市"],
    answer: 0,
  },
];

// 画面の部品を取得
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");
const messageEl = document.getElementById("message");
const retryBtn = document.getElementById("retry-btn");
const timerEl = document.querySelector(".timer");
const timerTextEl = document.getElementById("timer-text");
const timerFillEl = document.getElementById("timer-fill");

const TIME_LIMIT = 10; // 1問あたりの制限時間（秒）

let current = 0;      // 今何問目か
let score = 0;        // 正解数
let timeLeft = 0;     // 残り時間（秒）
let timerId = null;   // タイマーの番号（止めるときに使う）

// 残り時間の表示を更新する
function updateTimer() {
  timerTextEl.textContent = `残り ${timeLeft} 秒`;
  timerFillEl.style.width = `${(timeLeft / TIME_LIMIT) * 100}%`;
  timerEl.classList.toggle("danger", timeLeft <= 3);
}

// タイマーを開始する
function startTimer() {
  stopTimer();
  timeLeft = TIME_LIMIT;

  // バーを一瞬で満タンに戻す（アニメーションなし）
  timerFillEl.style.transition = "none";
  updateTimer();
  timerFillEl.offsetWidth; // ブラウザに今の状態を反映させる
  timerFillEl.style.transition = "";

  // 1秒ごとに残り時間を減らす
  timerId = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      checkAnswer(null); // 時間切れ（何も選ばなかった扱い）
    }
  }, 1000);
}

// タイマーを止める
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 問題を表示する
function showQuestion() {
  const q = questions[current];
  progressEl.textContent = `第${current + 1}問 / 全${questions.length}問`;
  questionEl.textContent = q.question;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.hidden = true;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => checkAnswer(index));
    choicesEl.appendChild(btn);
  });

  startTimer();
}

// 答え合わせ（selected が null のときは時間切れ）
function checkAnswer(selected) {
  stopTimer();
  const q = questions[current];
  const buttons = choicesEl.querySelectorAll(".choice-btn");

  // もう押せないようにする
  buttons.forEach((btn) => (btn.disabled = true));

  // 正解の選択肢は必ず緑にする
  buttons[q.answer].classList.add("correct");

  if (selected === null) {
    feedbackEl.textContent = `⏰ 時間切れ！ 正解は「${q.choices[q.answer]}」`;
    feedbackEl.classList.add("wrong");
  } else if (selected === q.answer) {
    score++;
    feedbackEl.textContent = "⭕ 正解！";
    feedbackEl.classList.add("correct");
  } else {
    buttons[selected].classList.add("wrong");
    feedbackEl.textContent = `❌ 不正解… 正解は「${q.choices[q.answer]}」`;
    feedbackEl.classList.add("wrong");
  }

  // 最後の問題なら「結果を見る」、それ以外は「次の問題へ」
  nextBtn.textContent = current === questions.length - 1 ? "結果を見る" : "次の問題へ";
  nextBtn.hidden = false;
}

// 結果を表示する
function showResult() {
  quizSection.hidden = true;
  resultSection.hidden = false;
  scoreEl.textContent = `${score} / ${questions.length} 点`;

  if (score === questions.length) {
    messageEl.textContent = "全問正解！すばらしい！🎉";
  } else if (score >= 3) {
    messageEl.textContent = "よくできました！";
  } else {
    messageEl.textContent = "もう一度チャレンジしてみよう！";
  }
}

// 最初から始める
function startQuiz() {
  current = 0;
  score = 0;
  resultSection.hidden = true;
  quizSection.hidden = false;
  showQuestion();
}

// 「次の問題へ」ボタン
nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// 「もう一度」ボタン
retryBtn.addEventListener("click", startQuiz);

// ページを開いたらスタート
startQuiz();
