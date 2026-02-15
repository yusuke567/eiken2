// ========== 英検2級 単語・熟語データ（文で覚える単熟語より） ==========
const WORDS = [
  // ===== 日常・学校生活 =====
  { word: "have second thoughts", japanese: "考え直す", emoji: "🤔", category: "daily" },
  { word: "make up your mind", japanese: "決める", emoji: "💡", category: "daily" },
  { word: "as time goes by", japanese: "時間が経つにつれて", emoji: "⏳", category: "daily" },
  { word: "fill up", japanese: "いっぱいになる", emoji: "📦", category: "daily" },
  { word: "end up with", japanese: "結局〜する羽目になる", emoji: "😅", category: "daily" },
  { word: "somehow", japanese: "どういうわけか", emoji: "🤷", category: "daily" },
  { word: "do good", japanese: "役に立つ", emoji: "✨", category: "daily" },
  { word: "be capable of", japanese: "〜する能力がある", emoji: "💪", category: "daily" },
  { word: "by all means", japanese: "ぜひ", emoji: "👍", category: "daily" },
  { word: "give a try", japanese: "試してみる", emoji: "🎯", category: "daily" },
  { word: "humidity", japanese: "謙虚さ", emoji: "🙏", category: "daily" },
  { word: "appeal to", japanese: "興味を引く", emoji: "✨", category: "daily" },
  { word: "abandon", japanese: "途中でやめる", emoji: "🚪", category: "daily" },
  { word: "dedicated", japanese: "献身的な", emoji: "💖", category: "daily" },
  { word: "conservation", japanese: "保護", emoji: "🌿", category: "daily" },
  { word: "habitat", japanese: "生息地", emoji: "🦁", category: "daily" },
  { word: "doubt", japanese: "疑わしい", emoji: "🤨", category: "daily" },
  { word: "get by", japanese: "なんとか切り抜ける", emoji: "😤", category: "daily" },

  // ===== 歴史・文化 =====
  { word: "break out", japanese: "勃発する", emoji: "💥", category: "history" },
  { word: "go through", japanese: "困難を通り抜ける", emoji: "🚶", category: "history" },
  { word: "consecutive", japanese: "連続した", emoji: "🔗", category: "history" },
  { word: "detect", japanese: "検知する", emoji: "🔍", category: "history" },
  { word: "poverty", japanese: "貧困", emoji: "😢", category: "history" },
  { word: "rural", japanese: "農村部の", emoji: "🌾", category: "history" },
  { word: "treaty", japanese: "条約", emoji: "📜", category: "history" },
  { word: "siblings", japanese: "兄弟姉妹", emoji: "👫", category: "history" },
  { word: "scarce", japanese: "乏しい", emoji: "🏜️", category: "history" },
  { word: "exquisite", japanese: "精巧で美しい", emoji: "🏯", category: "history" },
  { word: "deity", japanese: "神", emoji: "⛩️", category: "history" },
  { word: "come across", japanese: "偶然見つける", emoji: "🔎", category: "history" },
  { word: "bury", japanese: "埋める", emoji: "⛏️", category: "history" },
  { word: "worship", japanese: "崇拝・礼拝", emoji: "🙏", category: "history" },
  { word: "might", japanese: "権力", emoji: "👑", category: "history" },
  { word: "minaret", japanese: "尖塔", emoji: "🕌", category: "history" },
  { word: "tomb", japanese: "墓", emoji: "🪦", category: "history" },
  { word: "subcontinent", japanese: "亜大陸", emoji: "🌍", category: "history" },
  { word: "commemorate", japanese: "追悼する", emoji: "🕯️", category: "history" },
  { word: "be inscribed", japanese: "刻まれている", emoji: "📝", category: "history" },
  { word: "assume", japanese: "仮定する", emoji: "🧠", category: "history" },

  // ===== 社会・ニュース =====
  { word: "be indifferent to", japanese: "関心がない", emoji: "😐", category: "society" },
  { word: "call off", japanese: "中止する", emoji: "❌", category: "society" },
  { word: "in honor of", japanese: "〜に敬意を表して", emoji: "🏅", category: "society" },
  { word: "long for", japanese: "熱望する", emoji: "💭", category: "society" },
  { word: "impose", japanese: "無理やり負わせる", emoji: "⚖️", category: "society" },
  { word: "restriction", japanese: "規制", emoji: "🚫", category: "society" },
  { word: "hypothesis", japanese: "仮説", emoji: "🔬", category: "society" },
  { word: "underestimate", japanese: "過小評価する", emoji: "📉", category: "society" },
  { word: "awkward", japanese: "不器用な", emoji: "😬", category: "society" },
  { word: "represent", japanese: "象徴する・代表する", emoji: "🏛️", category: "society" },
  { word: "consent", japanese: "同意", emoji: "✅", category: "society" },
  { word: "settlement", japanese: "和解・和解金", emoji: "🤝", category: "society" },
  { word: "be fascinated with", japanese: "魅了されている", emoji: "🤩", category: "society" },
  { word: "discrimination", japanese: "差別", emoji: "🚫", category: "society" },

  // ===== ビジネス =====
  { word: "burden", japanese: "負担", emoji: "🏋️", category: "business" },
  { word: "insist", japanese: "強く主張する", emoji: "💬", category: "business" },
  { word: "be well off", japanese: "裕福な", emoji: "💰", category: "business" },
  { word: "so far", japanese: "いまのところ", emoji: "📊", category: "business" },
  { word: "do away with", japanese: "廃止する", emoji: "🗑️", category: "business" },
  { word: "stimulate", japanese: "刺激する", emoji: "⚡", category: "business" },
  { word: "appetite", japanese: "食欲", emoji: "🍽️", category: "business" },
  { word: "convey", japanese: "伝える", emoji: "📢", category: "business" },

  // ===== 健康・医療 =====
  { word: "get over", japanese: "克服する", emoji: "💪", category: "health" },
  { word: "on account of", japanese: "〜のせいで", emoji: "📋", category: "health" },
  { word: "on duty", japanese: "勤務時間中", emoji: "🏥", category: "health" },
  { word: "on top of", japanese: "〜に加えて", emoji: "➕", category: "health" },
  { word: "appreciate", japanese: "ありがたく思う", emoji: "🙏", category: "health" },
  { word: "take turns to", japanese: "交代で〜する", emoji: "🔄", category: "health" },
  { word: "turn out to be", japanese: "結果として〜とわかる", emoji: "💡", category: "health" },
  { word: "sore throat", japanese: "喉の炎症", emoji: "🤒", category: "health" },
  { word: "surgery", japanese: "外科手術", emoji: "🏥", category: "health" },
  { word: "refrain from", japanese: "〜を控える", emoji: "🛑", category: "health" },
  { word: "be fed up with", japanese: "うんざりしている", emoji: "😩", category: "health" },
  { word: "on the whole", japanese: "全体的に", emoji: "🌐", category: "health" },
  { word: "stick to", japanese: "約束を守り通す", emoji: "📌", category: "health" },
  { word: "not to mention", japanese: "言うまでもなく", emoji: "☝️", category: "health" },
  { word: "by no means", japanese: "決して〜ない", emoji: "🚫", category: "health" },
  { word: "sort out", japanese: "分類する", emoji: "📂", category: "health" },
  { word: "conventional", japanese: "従来の", emoji: "📦", category: "health" },
  { word: "on a daily basis", japanese: "毎日", emoji: "📅", category: "health" },

  // ===== 自然・科学 =====
  { word: "endangered", japanese: "絶滅の危機にある", emoji: "🐼", category: "nature" },
  { word: "mammal", japanese: "哺乳動物", emoji: "🦌", category: "nature" },
  { word: "chase away", japanese: "追い払う", emoji: "🐝", category: "nature" },
  { word: "take advantage of", japanese: "利用する", emoji: "🌿", category: "nature" },
  { word: "toxic", japanese: "有毒な", emoji: "☠️", category: "nature" },
  { word: "substance", japanese: "物質", emoji: "🧪", category: "nature" },
  { word: "destruction", japanese: "破壊", emoji: "💥", category: "nature" },
  { word: "drain", japanese: "排水溝", emoji: "🕳️", category: "nature" },
  { word: "live on", japanese: "〜を食べて生きる", emoji: "🦒", category: "nature" },
  { word: "extinct", japanese: "絶滅した", emoji: "🦤", category: "nature" },
  { word: "all at once", japanese: "一斉に", emoji: "🌳", category: "nature" },
  { word: "due to", japanese: "〜が原因で", emoji: "🔥", category: "nature" },
  { word: "concentrations", japanese: "濃度", emoji: "🧬", category: "nature" },
  { word: "be refined", japanese: "精製される", emoji: "⚗️", category: "nature" },
  { word: "subsidies", japanese: "補助金", emoji: "💵", category: "nature" },
  { word: "crust", japanese: "地殻", emoji: "🌎", category: "nature" },

  // ===== 思考・判断 =====
  { word: "take it for granted", japanese: "当然と思う", emoji: "🤷", category: "thinking" },
  { word: "be positive of", japanese: "確信している", emoji: "✊", category: "thinking" },
  { word: "hit on", japanese: "アイデアが思いつく", emoji: "💡", category: "thinking" },
  { word: "be absorbed in", japanese: "没頭する", emoji: "🎯", category: "thinking" },
  { word: "suppose that", japanese: "もし〜だとしたら", emoji: "🤔", category: "thinking" },
  { word: "go by", japanese: "〜に従う", emoji: "📏", category: "thinking" },
  { word: "be bound to", japanese: "〜する運命にある", emoji: "🔮", category: "thinking" },
  { word: "be puzzled about", japanese: "頭を悩ませる", emoji: "😕", category: "thinking" },
  { word: "conviction", japanese: "信念", emoji: "🔥", category: "thinking" },
  { word: "figure it out", japanese: "なんとか解決する", emoji: "🧩", category: "thinking" },
  { word: "obsession", japanese: "執着", emoji: "🎯", category: "thinking" },
  { word: "instinct", japanese: "直感", emoji: "⚡", category: "thinking" },

  // ===== 行動・動作 =====
  { word: "fold up", japanese: "折りたたむ", emoji: "📐", category: "action" },
  { word: "be urged to", japanese: "強く求められる", emoji: "📣", category: "action" },
  { word: "be made out of", japanese: "〜を材料としてできている", emoji: "🧱", category: "action" },
  { word: "absorb", japanese: "吸収する", emoji: "🧽", category: "action" },
  { word: "make up", japanese: "構成する", emoji: "🏗️", category: "action" },
  { word: "set out on", japanese: "出発する", emoji: "🚀", category: "action" },
  { word: "make do with", japanese: "今あるもので間に合わせる", emoji: "🔧", category: "action" },
  { word: "get rid of", japanese: "取り除く", emoji: "🗑️", category: "action" },
  { word: "put on", japanese: "着る", emoji: "👗", category: "action" },
  { word: "spill", japanese: "こぼす", emoji: "💧", category: "action" },
  { word: "come out", japanese: "発売する", emoji: "📖", category: "action" },
  { word: "aim for", japanese: "目標に向けて努力する", emoji: "🎯", category: "action" },
  { word: "come along", japanese: "偶然現れる", emoji: "🎁", category: "action" },
  { word: "get to", japanese: "〜へ到達する", emoji: "🛫", category: "action" },
  { word: "hand over", japanese: "引き渡す", emoji: "🤲", category: "action" },
  { word: "put out", japanese: "発表する", emoji: "📰", category: "action" },
  { word: "go against", japanese: "反対する・逆らう", emoji: "🔄", category: "action" },
  { word: "work on", japanese: "〜に取り組む", emoji: "💻", category: "action" },
  { word: "look after", japanese: "世話をする", emoji: "🤱", category: "action" },
  { word: "get on well", japanese: "仲良くする", emoji: "🤝", category: "action" },
  { word: "hang out", japanese: "ぶらぶらする", emoji: "🛋️", category: "action" },
  { word: "draw up blind", japanese: "ブラインドを上げる", emoji: "🪟", category: "action" },
  { word: "turn in", japanese: "提出する", emoji: "📤", category: "action" },
  { word: "blow out", japanese: "火を吹き消す", emoji: "🎂", category: "action" },
  { word: "propose a toast", japanese: "乾杯する", emoji: "🥂", category: "action" },
  { word: "place an order", japanese: "注文する", emoji: "🛒", category: "action" },
  { word: "get it done", japanese: "終わらせる", emoji: "✅", category: "action" },

  // ===== 人物・性格 =====
  { word: "mercy", japanese: "慈悲", emoji: "🕊️", category: "person" },
  { word: "intense", japanese: "強烈な", emoji: "🔥", category: "person" },
  { word: "conquer", japanese: "制圧する", emoji: "🏴", category: "person" },
  { word: "outgoing", japanese: "社交的な", emoji: "🗣️", category: "person" },
  { word: "bald", japanese: "禿げた", emoji: "👨‍🦲", category: "person" },
  { word: "pupil", japanese: "生徒", emoji: "🧒", category: "person" },
  { word: "well-behaved", japanese: "行儀が良い", emoji: "😇", category: "person" },
  { word: "superstition", japanese: "迷信", emoji: "🔮", category: "person" },
  { word: "empathy", japanese: "共感力", emoji: "💗", category: "person" },
  { word: "diploma", japanese: "修了証", emoji: "🎓", category: "person" },

  // ===== 経済・テクノロジー =====
  { word: "surge", japanese: "急騰する", emoji: "📈", category: "tech" },
  { word: "pursue", japanese: "追い求める", emoji: "🏃", category: "tech" },
  { word: "equilibrium", japanese: "安定", emoji: "⚖️", category: "tech" },
  { word: "clarify", japanese: "明確にする", emoji: "🔎", category: "tech" },
  { word: "sovereignty", japanese: "所有権", emoji: "🗝️", category: "tech" },
  { word: "immune", japanese: "影響を受けない", emoji: "🛡️", category: "tech" },
  { word: "substrate", japanese: "土台・基盤", emoji: "🧱", category: "tech" },
  { word: "preserve", japanese: "保護する", emoji: "🌱", category: "tech" },
  { word: "compress", japanese: "圧縮する", emoji: "📦", category: "tech" },
  { word: "uncertainty", japanese: "不確実さ", emoji: "❓", category: "tech" },
  { word: "obstacle", japanese: "障害", emoji: "🪨", category: "tech" },
  { word: "tremendous", japanese: "ものすごい", emoji: "🤯", category: "tech" },
  { word: "reliability", japanese: "信頼性", emoji: "🔒", category: "tech" },
  { word: "autonomous", japanese: "自律した", emoji: "🤖", category: "tech" },

  // ===== 社会問題・国際 =====
  { word: "intermediary", japanese: "仲介者", emoji: "🔗", category: "global" },
  { word: "exclude", japanese: "除外する", emoji: "🚫", category: "global" },
  { word: "undermine", japanese: "弱体化させる", emoji: "💣", category: "global" },
  { word: "simultaneously", japanese: "同時に", emoji: "⏱️", category: "global" },
  { word: "prosperity", japanese: "繁栄", emoji: "🌟", category: "global" },
  { word: "inequality", japanese: "格差", emoji: "📊", category: "global" },
  { word: "xenophobia", japanese: "外国人嫌悪", emoji: "😠", category: "global" },
  { word: "drawback", japanese: "欠点", emoji: "⚠️", category: "global" },
  { word: "robust", japanese: "強固な", emoji: "🏋️", category: "global" },
  { word: "formidable", japanese: "手強い", emoji: "💪", category: "global" },
  { word: "argument", japanese: "議論", emoji: "💬", category: "global" },
  { word: "reclaim", japanese: "取り戻す", emoji: "🔄", category: "global" },

  // ===== ビジネス英語・表現 =====
  { word: "promptly", japanese: "迅速に", emoji: "⏰", category: "formal" },
  { word: "failure", japanese: "失敗・不履行", emoji: "❌", category: "formal" },
  { word: "appropriate", japanese: "適切な", emoji: "✅", category: "formal" },
  { word: "violation", japanese: "違反", emoji: "⚠️", category: "formal" },
  { word: "reimbursement", japanese: "払い戻し", emoji: "💵", category: "formal" },
  { word: "vacancy", japanese: "空き", emoji: "🚪", category: "formal" },
  { word: "ultimately", japanese: "最終的に", emoji: "🏁", category: "formal" },
  { word: "get across", japanese: "理解させる", emoji: "🗣️", category: "formal" },
  { word: "take pride in", japanese: "誇りに思う", emoji: "🏆", category: "formal" },
  { word: "dwell on", japanese: "くよくよひきずる", emoji: "😔", category: "formal" },
  { word: "encourage", japanese: "勧める・励ます", emoji: "📣", category: "formal" },
  { word: "compulsory", japanese: "必修の", emoji: "📚", category: "formal" },
  { word: "when it comes to", japanese: "〜に関して言えば", emoji: "👉", category: "formal" },
];

// ========== フィードバックメッセージ ==========
const CORRECT_MESSAGES = ["いいね！", "そのちょうし！", "ナイス！", "グッド！", "すばらしい！"];
const COMPLETE_MESSAGES = ["すごい！🎉", "かんぺき！✨", "やったね！🌟", "バッチリ！💪", "さすが！🌸"];
const WRONG_MESSAGES = ["おしい！", "もういちど！", "がんばって！", "ドンマイ！"];

// ========== 音声エンジン ==========
class SoundEngine {
  constructor() {
    this.audioCtx = null;
  }

  init() {
    this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  ensureContext() {
    if (!this.audioCtx) this.init();
    if (this.audioCtx.state === "suspended") this.audioCtx.resume();
  }

  playCorrectLetter(letterIndex) {
    this.ensureContext();
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.type = "sine";
    osc.frequency.value = 880 + letterIndex * 40;
    gain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.08);
    osc.start(this.audioCtx.currentTime);
    osc.stop(this.audioCtx.currentTime + 0.08);
  }

  playWrongLetter() {
    this.ensureContext();
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.type = "square";
    osc.frequency.setValueAtTime(150, this.audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, this.audioCtx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.12);
    osc.start(this.audioCtx.currentTime);
    osc.stop(this.audioCtx.currentTime + 0.12);
  }

  playWordComplete() {
    this.ensureContext();
    const notes = [523, 659, 784]; // C5, E5, G5
    notes.forEach((freq, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.type = "sine";
      osc.frequency.value = freq;
      const startTime = this.audioCtx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);
      osc.start(startTime);
      osc.stop(startTime + 0.15);
    });
  }

  playGameOver() {
    this.ensureContext();
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.type = "sine";
      osc.frequency.value = freq;
      const startTime = this.audioCtx.currentTime + i * 0.15;
      const duration = i === 3 ? 0.4 : 0.15;
      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  }

  speakWord(word, japanese, onEnd) {
    if (!("speechSynthesis" in window)) return;
    // 前の発音が残っていたらキャンセル
    speechSynthesis.cancel();

    const voices = speechSynthesis.getVoices();
    const isFemale = (v) => /female|samantha|karen|victoria|fiona|moira|tessa/i.test(v.name);

    // 英語発音
    const enUtterance = new SpeechSynthesisUtterance(word);
    enUtterance.lang = "en-US";
    enUtterance.rate = 0.85;
    enUtterance.pitch = 1.0;
    enUtterance.volume = 1.0;
    const enVoice =
      voices.find(v => v.lang.startsWith("en") && isFemale(v) && v.localService) ||
      voices.find(v => v.lang.startsWith("en") && isFemale(v)) ||
      voices.find(v => v.lang.startsWith("en") && v.localService) ||
      voices.find(v => v.lang.startsWith("en"));
    if (enVoice) enUtterance.voice = enVoice;

    // 英語発音が終わったら日本語の意味を読み上げ
    enUtterance.onend = () => {
      const jaUtterance = new SpeechSynthesisUtterance(japanese);
      jaUtterance.lang = "ja-JP";
      jaUtterance.rate = 1.0;
      jaUtterance.pitch = 1.1;
      jaUtterance.volume = 1.0;
      const jaVoice =
        voices.find(v => v.lang.startsWith("ja") && v.localService) ||
        voices.find(v => v.lang.startsWith("ja"));
      if (jaVoice) jaUtterance.voice = jaVoice;
      if (onEnd) {
        jaUtterance.onend = onEnd;
        jaUtterance.onerror = onEnd;
      }
      speechSynthesis.speak(jaUtterance);
    };
    enUtterance.onerror = () => { if (onEnd) onEnd(); };

    speechSynthesis.speak(enUtterance);
  }
}

// ========== ゲームクラス ==========
class Game {
  constructor() {
    this.sound = new SoundEngine();
    this.words = [];
    this.currentIndex = 0;
    this.currentLetterPos = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.wrongAttemptsThisWord = 0;
    this.wordStartTime = 0;
    this.wordsToReview = [];
    this.wordResults = []; // 各単語のスコア内訳
    this.hintUsedThisWord = false;
    this.timerInterval = null;
    this.timeLeft = 30;
    this.TIME_LIMIT = 30;

    // DOM要素
    this.els = {
      startScreen: document.getElementById("startScreen"),
      gameScreen: document.getElementById("gameScreen"),
      gameOverScreen: document.getElementById("gameOverScreen"),
      scoreValue: document.getElementById("scoreValue"),
      streakDisplay: document.getElementById("streakDisplay"),
      progressText: document.getElementById("progressText"),
      emojiDisplay: document.getElementById("emojiDisplay"),
      japaneseHint: document.getElementById("japaneseHint"),
      letterBoxes: document.getElementById("letterBoxes"),
      feedback: document.getElementById("feedback"),
      scorePopup: document.getElementById("scorePopup"),
      progressFill: document.getElementById("progressFill"),
      hiddenInput: document.getElementById("hiddenInput"),
      finalScore: document.getElementById("finalScore"),
      finalStats: document.getElementById("finalStats"),
      reviewSection: document.getElementById("reviewSection"),
      gameArea: document.getElementById("gameArea"),
      timerDisplay: document.getElementById("timerDisplay"),
      timerFill: document.getElementById("timerFill"),
      retryBtn: document.getElementById("retryBtn"),
      fullRetryBtn: document.getElementById("fullRetryBtn"),
    };
  }

  // Fisher-Yates シャッフル
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  showScreen(screen) {
    this.els.startScreen.classList.remove("active");
    this.els.gameScreen.classList.remove("active");
    this.els.gameOverScreen.classList.remove("active");
    screen.classList.add("active");
  }

  start(reviewWords = null) {
    this.sound.ensureContext();
    if (reviewWords && reviewWords.length > 0) {
      this.words = this.shuffle(reviewWords); // 復習モード: 指定された単語のみ
    } else {
      this.words = this.shuffle(WORDS).slice(0, 20); // 通常モード: 20問出題
    }
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.wordsToReview = [];
    this.wordResults = [];
    this.totalBasePoints = 0;
    this.totalSpeedBonus = 0;
    this.totalComboBonus = 0;
    this.totalErrorPenalty = 0;
    this.totalHintPenalty = 0;

    this.els.scoreValue.textContent = "0";
    this.updateStreakDisplay();
    this.showScreen(this.els.gameScreen);
    this.loadWord();
    this.focusInput();
  }

  loadWord() {
    const word = this.words[this.currentIndex];
    this.wrongAttemptsThisWord = 0;
    this.hintUsedThisWord = false;
    this.wordStartTime = Date.now();

    // 絵文字
    this.els.emojiDisplay.textContent = word.emoji;

    // 日本語ヒント
    this.els.japaneseHint.textContent = word.japanese;

    // 問題番号
    this.els.progressText.textContent = `${this.currentIndex + 1}/${this.words.length}`;

    // プログレスバー
    const progress = (this.currentIndex / this.words.length) * 100;
    this.els.progressFill.style.width = `${progress}%`;

    // フィードバッククリア
    this.els.feedback.textContent = "";

    // 文字ボックス生成
    this.els.letterBoxes.innerHTML = "";
    for (let i = 0; i < word.word.length; i++) {
      const char = word.word[i];
      const isSpace = char === " ";

      const box = document.createElement("div");
      box.className = "letter-box";
      box.dataset.index = i;

      if (isSpace) {
        // スペースは自動的に埋める（入力不要）
        box.classList.add("space-box");
        box.textContent = " ";
      } else {
        // 空ボックス（ヒントなし）
        box.textContent = "";
      }

      this.els.letterBoxes.appendChild(box);
    }

    // 最初のアクティブ文字を設定（スペースをスキップ）
    this.currentLetterPos = 0;
    this.skipSpaces();
    if (this.currentLetterPos < word.word.length) {
      const boxes = this.els.letterBoxes.children;
      boxes[this.currentLetterPos].classList.add("active");
    }

    // ネイティブ発音: 英語 → 日本語の意味
    this.sound.speakWord(word.word, word.japanese, () => this.focusInput());

    // タイマー開始
    this.startTimer();

    // フォーカス設定
    this.focusInput();
  }

  startTimer() {
    this.stopTimer();
    this.timeLeft = this.TIME_LIMIT;
    this.updateTimerDisplay();
    this.els.timerFill.classList.remove("timer-danger");

    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      this.updateTimerDisplay();

      // 残り5秒で赤く
      if (this.timeLeft <= 5) {
        this.els.timerFill.classList.add("timer-danger");
      }

      // 時間切れ
      if (this.timeLeft <= 0) {
        this.stopTimer();
        this.timeUp();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  updateTimerDisplay() {
    this.els.timerDisplay.textContent = `${this.timeLeft}秒`;
    const percent = (this.timeLeft / this.TIME_LIMIT) * 100;
    this.els.timerFill.style.width = `${percent}%`;
  }

  timeUp() {
    const currentWord = this.words[this.currentIndex];
    const boxes = this.els.letterBoxes.children;

    // 残りの文字をすべて表示（不正解として）
    for (let i = this.currentLetterPos; i < currentWord.word.length; i++) {
      boxes[i].textContent = currentWord.word[i];
      boxes[i].classList.remove("active");
      if (currentWord.word[i] !== " ") {
        boxes[i].classList.add("timeout");
      }
    }

    this.showFeedback("⏰ 時間切れ！", "#e06060");
    this.sound.playWrongLetter();

    // 内訳を記録（時間切れ）
    this.wordResults.push({
      word: currentWord.word,
      emoji: currentWord.emoji,
      japanese: currentWord.japanese,
      score: 0,
      basePoints: 0,
      speedBonus: 0,
      comboBonus: 0,
      errorPenalty: 0,
      hintPenalty: 0,
      errors: this.wrongAttemptsThisWord,
      time: this.TIME_LIMIT,
      timedOut: true,
    });

    // 復習リストに追加
    if (!this.wordsToReview.includes(currentWord)) {
      this.wordsToReview.push(currentWord);
    }

    // ストリークリセット
    this.streak = 0;
    this.updateStreakDisplay();

    // 次の問題へ
    this.currentIndex++;
    if (this.currentIndex >= this.words.length) {
      setTimeout(() => this.endGame(), 1500);
    } else {
      setTimeout(() => this.loadWord(), 1500);
    }
  }

  handleKeypress(key) {
    if (!/^[a-z ]$/.test(key)) return;

    this.totalKeystrokes++;
    const currentWord = this.words[this.currentIndex];
    const expectedLetter = currentWord.word[this.currentLetterPos];
    const boxes = this.els.letterBoxes.children;

    if (key === expectedLetter) {
      // 正解
      this.correctKeystrokes++;
      this.sound.playCorrectLetter(this.currentLetterPos);

      // 文字ボックスを埋める
      const box = boxes[this.currentLetterPos];
      box.textContent = key;
      box.classList.remove("active", "extra-hint");
      box.classList.add("correct");

      this.currentLetterPos++;

      // スペースをスキップ
      this.skipSpaces();

      // 次の文字ボックスをアクティブに
      if (this.currentLetterPos < currentWord.word.length) {
        boxes[this.currentLetterPos].classList.add("active");
        // ランダムに褒める（3文字に1回くらい）
        if (Math.random() < 0.3) {
          this.showFeedback(this.randomFrom(CORRECT_MESSAGES), "#5ec49e");
        }
      }

      // 単語完成
      if (this.currentLetterPos >= currentWord.word.length) {
        this.completeWord();
      }
    } else {
      // 不正解
      this.wrongAttemptsThisWord++;
      this.sound.playWrongLetter();

      // シェイク
      const box = boxes[this.currentLetterPos];
      box.classList.remove("wrong");
      void box.offsetWidth; // reflow
      box.classList.add("wrong");
      setTimeout(() => box.classList.remove("wrong"), 400);

      // フィードバック
      this.showFeedback(this.randomFrom(WRONG_MESSAGES), "#e06060");

      // ストリークリセット
      this.streak = 0;
      this.updateStreakDisplay();

      // 3回不正解で追加ヒント（正解の文字を表示し続ける + 答え表示）
      if (this.wrongAttemptsThisWord >= 3) {
        if (!this.hintUsedThisWord) {
          this.hintUsedThisWord = true;
        }
        this.showFeedback(`💡 答え: ${currentWord.word}`, "#8babc7");
        box.textContent = expectedLetter;
        box.classList.add("extra-hint");
      }
    }
  }

  completeWord() {
    this.stopTimer();
    const currentWord = this.words[this.currentIndex];
    const timeTaken = (Date.now() - this.wordStartTime) / 1000;

    // スコア計算
    const basePoints = currentWord.word.length * 20;
    const speedBonus = Math.max(0, Math.floor((15 - timeTaken) * 10));
    const errorPenalty = this.wrongAttemptsThisWord * 15;
    const hintPenalty = this.hintUsedThisWord ? 30 : 0;
    this.streak++;
    if (this.streak > this.bestStreak) this.bestStreak = this.streak;
    const comboBonus = Math.min(this.streak, 10) * 5;

    const wordScore = Math.max(0, basePoints + speedBonus - errorPenalty - hintPenalty + comboBonus);
    this.score += wordScore;

    // 内訳を記録
    this.totalBasePoints += basePoints;
    this.totalSpeedBonus += speedBonus;
    this.totalComboBonus += comboBonus;
    this.totalErrorPenalty += errorPenalty;
    this.totalHintPenalty += hintPenalty;
    this.wordResults.push({
      word: currentWord.word,
      emoji: currentWord.emoji,
      japanese: currentWord.japanese,
      score: wordScore,
      basePoints,
      speedBonus,
      comboBonus,
      errorPenalty,
      hintPenalty,
      errors: this.wrongAttemptsThisWord,
      time: Math.round(timeTaken * 10) / 10,
      timedOut: false,
    });

    // 復習リストに追加（3回以上不正解）
    if (this.wrongAttemptsThisWord >= 3) {
      this.wordsToReview.push(currentWord);
    }

    // UI更新
    this.els.scoreValue.textContent = this.score;
    this.updateStreakDisplay();
    this.showFeedback(this.randomFrom(COMPLETE_MESSAGES), "#3a6ea5");
    this.showScorePopup(`+${wordScore}`);
    this.sound.playWordComplete();
    this.showSparkles();

    // 次の問題へ
    this.currentIndex++;
    if (this.currentIndex >= this.words.length) {
      setTimeout(() => this.endGame(), 1200);
    } else {
      setTimeout(() => this.loadWord(), 1200);
    }
  }

  endGame() {
    this.stopTimer();
    this.sound.playGameOver();

    // プログレスバー100%
    this.els.progressFill.style.width = "100%";

    const accuracy = this.totalKeystrokes > 0
      ? Math.round((this.correctKeystrokes / this.totalKeystrokes) * 100)
      : 0;

    // 前回スコアとの比較（localStorage）
    const prevScore = parseInt(localStorage.getItem("eiken2_prevScore") || "0", 10);
    const prevAccuracy = parseInt(localStorage.getItem("eiken2_prevAccuracy") || "0", 10);
    const prevBestStreak = parseInt(localStorage.getItem("eiken2_prevBestStreak") || "0", 10);
    const isFirstTime = !localStorage.getItem("eiken2_prevScore");

    // 今回のスコアを保存
    localStorage.setItem("eiken2_prevScore", String(this.score));
    localStorage.setItem("eiken2_prevAccuracy", String(accuracy));
    localStorage.setItem("eiken2_prevBestStreak", String(this.bestStreak));

    // 差分表示ヘルパー
    const diffBadge = (current, prev, unit = "") => {
      if (isFirstTime) return "";
      const diff = current - prev;
      if (diff > 0) return `<span class="diff-up">+${diff}${unit}</span>`;
      if (diff < 0) return `<span class="diff-down">${diff}${unit}</span>`;
      return `<span class="diff-same">±0${unit}</span>`;
    };

    // スコア表示 + 前回比
    this.els.finalScore.innerHTML = `⭐ ${this.score}点 ${diffBadge(this.score, prevScore)}`;

    // 統計
    this.els.finalStats.innerHTML = `
      <div class="stat-item">
        <div class="stat-label">正確さ</div>
        <div class="stat-value">${accuracy}% ${diffBadge(accuracy, prevAccuracy, "%")}</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">最大コンボ</div>
        <div class="stat-value">🔥 ${this.bestStreak} ${diffBadge(this.bestStreak, prevBestStreak)}</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">問題数</div>
        <div class="stat-value">${this.words.length}問</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">正しいタイプ</div>
        <div class="stat-value">${this.correctKeystrokes}文字</div>
      </div>
    `;

    // 得点の内訳
    const breakdownEl = document.getElementById("scoreBreakdown");
    breakdownEl.innerHTML = `
      <div class="breakdown-title">得点の内訳</div>
      <div class="breakdown-summary">
        <div class="breakdown-row">
          <span class="breakdown-label">基本点</span>
          <span class="breakdown-value">${this.totalBasePoints}</span>
        </div>
        <div class="breakdown-row">
          <span class="breakdown-label">スピードボーナス</span>
          <span class="breakdown-value positive">+${this.totalSpeedBonus}</span>
        </div>
        <div class="breakdown-row">
          <span class="breakdown-label">コンボボーナス</span>
          <span class="breakdown-value positive">+${this.totalComboBonus}</span>
        </div>
        <div class="breakdown-row">
          <span class="breakdown-label">ミスペナルティ</span>
          <span class="breakdown-value negative">${this.totalErrorPenalty > 0 ? "-" + this.totalErrorPenalty : "0"}</span>
        </div>
        <div class="breakdown-row">
          <span class="breakdown-label">ヒントペナルティ</span>
          <span class="breakdown-value negative">${this.totalHintPenalty > 0 ? "-" + this.totalHintPenalty : "0"}</span>
        </div>
        <div class="breakdown-row breakdown-total">
          <span class="breakdown-label">合計</span>
          <span class="breakdown-value">${this.score}点</span>
        </div>
      </div>
    `;

    // 各単語の結果テーブル
    const detailEl = document.getElementById("wordDetail");
    const rows = this.wordResults.map((r, i) => {
      const status = r.timedOut
        ? '<span class="word-status timeout-badge">時間切れ</span>'
        : r.errors === 0
          ? '<span class="word-status perfect-badge">完ぺき</span>'
          : r.errors >= 3
            ? '<span class="word-status hint-badge">ヒント</span>'
            : `<span class="word-status miss-badge">ミス${r.errors}</span>`;
      return `
        <div class="word-row ${r.timedOut ? "word-row-timeout" : r.errors === 0 ? "word-row-perfect" : ""}">
          <span class="word-num">${i + 1}</span>
          <span class="word-emoji">${r.emoji}</span>
          <span class="word-name">${r.word}</span>
          <span class="word-jp">${r.japanese}</span>
          ${status}
          <span class="word-score">${r.score}点</span>
        </div>`;
    }).join("");

    detailEl.innerHTML = `
      <div class="detail-title">単語ごとの結果</div>
      <div class="word-list-detail">${rows}</div>
    `;

    // 「にがて問題を練習する！」ボタンの表示制御
    const hasReviewWords = this.wordResults.some(r => r.errors > 0 || r.timedOut);
    if (hasReviewWords) {
      this.els.retryBtn.style.display = "inline-block";
    } else {
      this.els.retryBtn.style.display = "none";
    }

    // 復習セクション
    if (this.wordsToReview.length > 0) {
      this.els.reviewSection.innerHTML = `
        <div class="review-title">もう一度練習しよう！</div>
        <div class="review-list">
          ${this.wordsToReview.map(w =>
            `<span class="review-word">${w.emoji} ${w.word}（${w.japanese}）</span>`
          ).join("")}
        </div>
      `;
    } else {
      this.els.reviewSection.innerHTML = `
        <div class="review-title">🌟 全問クリア！すごいね！</div>
      `;
    }

    this.showScreen(this.els.gameOverScreen);
  }

  // スペースをスキップして次の入力位置に進む
  skipSpaces() {
    const currentWord = this.words[this.currentIndex];
    while (this.currentLetterPos < currentWord.word.length && currentWord.word[this.currentLetterPos] === " ") {
      const boxes = this.els.letterBoxes.children;
      boxes[this.currentLetterPos].classList.add("correct", "space-box");
      this.currentLetterPos++;
    }
  }

  // ========== 復習用単語取得 ==========

  getReviewWords() {
    // 「完ぺき」でなかった単語（errors > 0 または時間切れ）を返す
    const reviewWordNames = this.wordResults
      .filter(r => r.errors > 0 || r.timedOut)
      .map(r => r.word);
    return WORDS.filter(w => reviewWordNames.includes(w.word));
  }

  // ========== ヘルパー ==========

  showFeedback(text, color) {
    this.els.feedback.textContent = text;
    this.els.feedback.style.color = color || "#3a6ea5";
    clearTimeout(this._feedbackTimer);
    this._feedbackTimer = setTimeout(() => {
      this.els.feedback.textContent = "";
    }, 1500);
  }

  showScorePopup(text) {
    this.els.scorePopup.textContent = text;
    this.els.scorePopup.classList.remove("show");
    void this.els.scorePopup.offsetWidth;
    this.els.scorePopup.classList.add("show");
    setTimeout(() => this.els.scorePopup.classList.remove("show"), 1000);
  }

  showSparkles() {
    const container = document.createElement("div");
    container.className = "sparkle-container";
    document.body.appendChild(container);

    const stars = ["⭐", "✨", "🌟", "💫", "📘"];
    for (let i = 0; i < 8; i++) {
      const star = document.createElement("div");
      star.className = "sparkle-star";
      star.textContent = stars[Math.floor(Math.random() * stars.length)];
      star.style.left = `${20 + Math.random() * 60}%`;
      star.style.top = `${20 + Math.random() * 40}%`;
      star.style.animationDelay = `${Math.random() * 0.3}s`;
      star.style.fontSize = `${16 + Math.random() * 20}px`;
      container.appendChild(star);
    }

    setTimeout(() => container.remove(), 1200);
  }

  updateStreakDisplay() {
    if (this.streak >= 3) {
      this.els.streakDisplay.textContent = `🔥 ${this.streak}コンボ`;
    } else if (this.streak > 0) {
      this.els.streakDisplay.textContent = `${this.streak}コンボ`;
    } else {
      this.els.streakDisplay.textContent = "";
    }
  }

  randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  focusInput() {
    const input = this.els.hiddenInput;
    input.value = "";
    input.focus();
  }
}

// ========== 初期化 ==========
document.addEventListener("DOMContentLoaded", () => {
  const game = new Game();
  const hiddenInput = document.getElementById("hiddenInput");
  const tapHint = document.getElementById("tapHint");
  let isGameScreen = false;
  let isComposing = false; // IME変換中フラグ

  // 音声合成のvoicesをプリロード
  if ("speechSynthesis" in window) {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  }

  // iOS対応: ボタンクリック（ユーザーアクション）の中でフォーカスを設定
  const focusAndStart = (reviewWords) => {
    hiddenInput.focus(); // ユーザーアクションのコンテキスト内でフォーカス（iOS必須）
    game.start(reviewWords);
  };

  // スタートボタン
  document.getElementById("startBtn").addEventListener("click", () => {
    focusAndStart();
  });

  // にがて問題を練習するボタン
  document.getElementById("retryBtn").addEventListener("click", () => {
    const reviewWords = game.getReviewWords();
    focusAndStart(reviewWords);
  });

  // 全問チャレンジボタン
  document.getElementById("fullRetryBtn").addEventListener("click", () => {
    focusAndStart();
  });

  // ゲーム画面の表示状態を監視
  const observer = new MutationObserver(() => {
    isGameScreen = document.getElementById("gameScreen").classList.contains("active");
  });
  observer.observe(document.getElementById("gameScreen"), { attributes: true, attributeFilter: ["class"] });

  // PC向け: documentレベルでキーボード入力をキャプチャ（フォーカス不要）
  document.addEventListener("keydown", (e) => {
    if (!isGameScreen) return;
    if (e.key === " " || (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key))) {
      e.preventDefault();
      game.handleKeypress(e.key === " " ? " " : e.key.toLowerCase());
    }
  });

  // モバイル向け: IME変換を追跡
  hiddenInput.addEventListener("compositionstart", () => { isComposing = true; });
  hiddenInput.addEventListener("compositionend", (e) => {
    isComposing = false;
    const text = e.data || "";
    for (const ch of text) {
      if (/^[a-zA-Z ]$/.test(ch)) {
        game.handleKeypress(ch.toLowerCase());
      }
    }
    hiddenInput.value = "";
  });

  // モバイル向け: hiddenInputのinputイベント
  hiddenInput.addEventListener("input", () => {
    if (isComposing) return;
    const value = hiddenInput.value;
    if (value.length > 0) {
      for (const ch of value) {
        if (/^[a-zA-Z ]$/.test(ch)) {
          game.handleKeypress(ch.toLowerCase());
        }
      }
      hiddenInput.value = "";
    }
  });

  // キーボード表示/非表示の検出（タップヒント制御）
  hiddenInput.addEventListener("focus", () => {
    if (tapHint) tapHint.style.display = "none";
  });
  hiddenInput.addEventListener("blur", () => {
    if (tapHint && isGameScreen) tapHint.style.display = "";
  });

  // iOS Chrome対応: labelのfor属性だけではキーボードが出ないため、
  // gameAreaのtouchendで直接focusする
  document.getElementById("gameArea").addEventListener("touchend", (e) => {
    if (!isGameScreen) return;
    // ボタン等のタッチは除外
    if (e.target.tagName === "BUTTON" || e.target.tagName === "A") return;
    e.preventDefault();
    hiddenInput.focus();
  });
});
