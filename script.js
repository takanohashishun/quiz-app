// 問題データ（answer は正解の選択肢の文字。選択肢の順番は毎回シャッフルされます）
const questions = [
  {
    question: "日本で一番高い山はどれ？",
    choices: ["富士山", "北岳", "槍ヶ岳", "御嶽山"],
    answer: "富士山",
    explanation: "富士山の高さは3776mで、静岡県と山梨県にまたがっています。2番目に高い山は南アルプスの北岳（3193m）です。",
  },
  {
    question: "日本で一番長い川はどれ？",
    choices: ["信濃川", "利根川", "石狩川", "木曽川"],
    answer: "信濃川",
    explanation: "信濃川は長さ367kmで、長野県から新潟県へ流れて日本海に注ぎます。長野県の中では「千曲川」と呼ばれています。",
  },
  {
    question: "日本で一番面積が大きい都道府県はどこ？",
    choices: ["北海道", "岩手県", "福島県", "長野県"],
    answer: "北海道",
    explanation: "北海道の面積は日本の国土の約5分の1を占めます。2番目の岩手県と比べても5倍以上の広さがあります。",
  },
  {
    question: "日本で一番面積が小さい都道府県はどこ？",
    choices: ["香川県", "大阪府", "東京都", "沖縄県"],
    answer: "香川県",
    explanation: "香川県は四国の北東部にある県で、面積は日本で一番小さいです。2番目に小さいのは大阪府です。",
  },
  {
    question: "日本で一番大きい湖はどれ？",
    choices: ["琵琶湖", "霞ヶ浦", "サロマ湖", "猪苗代湖"],
    answer: "琵琶湖",
    explanation: "琵琶湖は滋賀県にあり、県の面積の約6分の1を占めています。近畿地方の多くの人の水源にもなっています。",
  },
  {
    question: "日本で一番深い湖はどれ？",
    choices: ["田沢湖", "支笏湖", "摩周湖", "琵琶湖"],
    answer: "田沢湖",
    explanation: "秋田県の田沢湖は最大の深さが423mあり、日本一深い湖です。2番目は北海道の支笏湖です。",
  },
  {
    question: "流域面積（雨水が集まる範囲の広さ）が日本で一番大きい川はどれ？",
    choices: ["利根川", "信濃川", "石狩川", "北上川"],
    answer: "利根川",
    explanation: "利根川は関東地方を流れる川で、流域面積が日本一です。「坂東太郎」というニックネームでも知られています。",
  },
  {
    question: "日本で一番面積が大きい島はどれ？",
    choices: ["本州", "北海道", "九州", "四国"],
    answer: "本州",
    explanation: "本州は日本列島の中心となる島で、東京や大阪もここにあります。2番目に大きいのは北海道です。",
  },
  {
    question: "日本の最も南にある島はどれ？",
    choices: ["沖ノ鳥島", "南鳥島", "与那国島", "波照間島"],
    answer: "沖ノ鳥島",
    explanation: "沖ノ鳥島は東京都小笠原村に属する、日本の最南端の島です。南鳥島は日本の最東端の島です。",
  },
  {
    question: "沖縄県の県庁所在地はどこ？",
    choices: ["那覇市", "沖縄市", "名護市", "浦添市"],
    answer: "那覇市",
    explanation: "那覇市は沖縄本島の南部にある、沖縄県の県庁所在地です。首里城があることでも知られています。",
  },
  {
    question: "北海道の道庁所在地はどこ？",
    choices: ["札幌市", "函館市", "旭川市", "小樽市"],
    answer: "札幌市",
    explanation: "札幌市は北海道の道庁所在地で、北海道で一番大きな都市です。道路が碁盤の目のように整っています。",
  },
  {
    question: "県名と県庁所在地の名前がちがう県はどれ？",
    choices: ["宮城県", "静岡県", "新潟県", "福岡県"],
    answer: "宮城県",
    explanation: "宮城県の県庁所在地は仙台市です。静岡県は静岡市、新潟県は新潟市、福岡県は福岡市が県庁所在地です。",
  },
  {
    question: "四国地方にない県はどれ？",
    choices: ["岡山県", "愛媛県", "高知県", "徳島県"],
    answer: "岡山県",
    explanation: "四国地方は徳島県・香川県・愛媛県・高知県の4県です。岡山県は中国地方の県です。",
  },
  {
    question: "海に面していない県はどれ？",
    choices: ["栃木県", "茨城県", "静岡県", "三重県"],
    answer: "栃木県",
    explanation: "栃木県は周りをほかの県に囲まれた「海なし県」です。海なし県は栃木・群馬・埼玉・山梨・長野・岐阜・滋賀・奈良の8県です。",
  },
  {
    question: "太平洋に面している県はどれ？",
    choices: ["高知県", "島根県", "鳥取県", "福井県"],
    answer: "高知県",
    explanation: "高知県は四国の南側にあり、太平洋に面しています。島根県・鳥取県・福井県は日本海に面しています。",
  },
  {
    question: "瀬戸大橋は、岡山県と何県を結んでいる？",
    choices: ["香川県", "愛媛県", "徳島県", "高知県"],
    answer: "香川県",
    explanation: "瀬戸大橋は瀬戸内海をこえて、本州の岡山県と四国の香川県を結んでいます。道路と鉄道の両方が通る橋です。",
  },
  {
    question: "日本三景のひとつ「天橋立」がある都道府県はどこ？",
    choices: ["京都府", "兵庫県", "広島県", "宮城県"],
    answer: "京都府",
    explanation: "天橋立は京都府宮津市にある、松の木が並ぶ細長い砂の地形です。日本三景のほかの2つは宮城県の松島と広島県の宮島です。",
  },
  {
    question: "「北アルプス」と呼ばれる山脈はどれ？",
    choices: ["飛騨山脈", "木曽山脈", "赤石山脈", "奥羽山脈"],
    answer: "飛騨山脈",
    explanation: "飛騨山脈は北アルプスとも呼ばれます。木曽山脈は中央アルプス、赤石山脈は南アルプスと呼ばれ、3つを合わせて日本アルプスといいます。",
  },
  {
    question: "世界自然遺産「白神山地」は、青森県と何県にまたがっている？",
    choices: ["秋田県", "岩手県", "山形県", "北海道"],
    answer: "秋田県",
    explanation: "白神山地は青森県と秋田県にまたがる山地で、ブナの原生林が広がっています。1993年に日本で初めての世界自然遺産のひとつになりました。",
  },
  {
    question: "大きなカルデラ（火山のくぼ地）で有名な阿蘇山がある県はどこ？",
    choices: ["熊本県", "大分県", "宮崎県", "鹿児島県"],
    answer: "熊本県",
    explanation: "阿蘇山は熊本県にある火山で、世界でも有数の大きさのカルデラがあります。カルデラの中には町や村があり、人が暮らしています。",
  },
];

const QUESTION_COUNT = 10; // 1回に出す問題の数
const TIME_LIMIT = 10;     // 1問あたりの制限時間（秒）
const AUTO_NEXT_DELAY = 700; // 正解したあと次へ進むまでの時間（ミリ秒。700 = 0.7秒）

const BEST_SCORE_KEY = "geo-quiz-best-score"; // 最高得点をブラウザに保存するときの名前

// 画面の部品を取得
const startSection = document.getElementById("start");
const bestScoreEl = document.getElementById("best-score");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const newRecordEl = document.getElementById("new-record");
const homeBtn = document.getElementById("home-btn");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const explanationEl = document.getElementById("explanation");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");
const rateEl = document.getElementById("rate");
const messageEl = document.getElementById("message");
const retryBtn = document.getElementById("retry-btn");
const timerEl = document.querySelector(".timer");
const timerTextEl = document.getElementById("timer-text");
const timerFillEl = document.getElementById("timer-fill");

let quizQuestions = []; // 今回出題する問題（ランダムに選んだもの）
let current = 0;        // 今何問目か
let score = 0;          // 正解数
let timeLeft = 0;       // 残り時間（秒）
let timerId = null;     // タイマーの番号（止めるときに使う）
let autoNextId = null;  // 正解後に自動で進むための予約の番号

// 保存されている最高得点を読む（まだ記録がなければ null）
function loadBestScore() {
  try {
    const saved = localStorage.getItem(BEST_SCORE_KEY);
    return saved === null ? null : Number(saved);
  } catch (e) {
    return null; // 保存が使えないブラウザでも止まらないようにする
  }
}

// 最高得点を保存する
function saveBestScore(value) {
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(value));
  } catch (e) {
    // 保存できなくてもクイズは続けられるので何もしない
  }
}

// 最高得点の記録を消す
function clearBestScore() {
  try {
    localStorage.removeItem(BEST_SCORE_KEY);
  } catch (e) {
    // 何もしない
  }
}

// 最初の画面を表示する
function showStart() {
  stopTimer();
  clearTimeout(autoNextId);
  const best = loadBestScore();
  bestScoreEl.textContent = best === null ? "まだ記録がありません" : `${best} / ${QUESTION_COUNT} 点`;
  quizSection.hidden = true;
  resultSection.hidden = true;
  startSection.hidden = false;
}

// 配列の順番をランダムに並べかえた新しい配列を返す
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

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
  const q = quizQuestions[current];
  progressEl.textContent = `第${current + 1}問 / 全${quizQuestions.length}問`;
  questionEl.textContent = q.question;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  explanationEl.textContent = "";
  explanationEl.hidden = true;
  nextBtn.hidden = true;

  // 選択肢を毎回シャッフルして並べる
  choicesEl.innerHTML = "";
  shuffle(q.choices).forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => checkAnswer(choice));
    choicesEl.appendChild(btn);
  });

  startTimer();
}

// 答え合わせ（selected が null のときは時間切れ）
function checkAnswer(selected) {
  stopTimer(); // 解説を読んでいる間は時間を止める
  const q = quizQuestions[current];
  const buttons = choicesEl.querySelectorAll(".choice-btn");

  buttons.forEach((btn) => {
    btn.disabled = true; // もう押せないようにする
    if (btn.textContent === q.answer) {
      btn.classList.add("correct"); // 正解の選択肢は緑
    } else if (btn.textContent === selected) {
      btn.classList.add("wrong");   // 選んだ不正解は赤
    }
  });

  // 正解のときは「正解！」を1.5秒表示して、自動で次へ進む（解説と「次へ」ボタンは出さない）
  if (selected === q.answer) {
    score++;
    feedbackEl.textContent = "⭕ 正解！";
    feedbackEl.classList.add("correct");
    autoNextId = setTimeout(goNext, AUTO_NEXT_DELAY);
    return;
  }

  // 不正解・時間切れのときは、正解と解説を出して「次へ」を押すまで待つ
  if (selected === null) {
    feedbackEl.textContent = `⏰ 時間切れ！ 正解は「${q.answer}」`;
    feedbackEl.classList.add("wrong");
  } else {
    feedbackEl.textContent = `❌ 不正解… 正解は「${q.answer}」`;
    feedbackEl.classList.add("wrong");
  }

  // 解説を表示
  explanationEl.textContent = q.explanation;
  explanationEl.hidden = false;

  // 最後の問題なら「結果を見る」、それ以外は「次へ」
  nextBtn.textContent = current === quizQuestions.length - 1 ? "結果を見る" : "次へ";
  nextBtn.hidden = false;

  // スマホで画面の下にかくれないよう、ボタンが見える位置までスクロール
  nextBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// 結果を表示する
function showResult() {
  quizSection.hidden = true;
  resultSection.hidden = false;
  scoreEl.textContent = `${score} / ${quizQuestions.length} 点`;
  rateEl.textContent = `正解率 ${Math.round((score / quizQuestions.length) * 100)}%`;

  // 最高得点を更新したら保存して「新記録！」を出す（0点のときは記録しない）
  const best = loadBestScore();
  const isNewRecord = score > 0 && (best === null || score > best);
  if (isNewRecord) {
    saveBestScore(score);
  }
  newRecordEl.hidden = !isNewRecord;

  if (score === quizQuestions.length) {
    messageEl.textContent = "全問正解！すばらしい！🎉";
  } else if (score >= quizQuestions.length * 0.7) {
    messageEl.textContent = "よくできました！";
  } else {
    messageEl.textContent = "もう一度チャレンジしてみよう！";
  }
}

// 最初から始める（20問の中からランダムに10問選ぶ）
function startQuiz() {
  clearTimeout(autoNextId);
  quizQuestions = shuffle(questions).slice(0, QUESTION_COUNT);
  current = 0;
  score = 0;
  startSection.hidden = true;
  resultSection.hidden = true;
  quizSection.hidden = false;
  showQuestion();
}

// 次の問題へ進む（最後の問題のあとは結果画面へ）
function goNext() {
  clearTimeout(autoNextId);
  current++;
  if (current < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// 「次へ」ボタン
nextBtn.addEventListener("click", goNext);

// 「スタート」「もう一度」ボタン
startBtn.addEventListener("click", startQuiz);
retryBtn.addEventListener("click", startQuiz);

// 「最初の画面へ」ボタン
homeBtn.addEventListener("click", showStart);

// 「記録をリセット」ボタン（まちがって押したときのために確認する）
resetBtn.addEventListener("click", () => {
  if (loadBestScore() === null) {
    return; // 記録がなければ何もしない
  }
  if (confirm("最高得点の記録をリセットしますか？")) {
    clearBestScore();
    showStart();
  }
});

// ページを開いたら最初の画面を表示
showStart();
