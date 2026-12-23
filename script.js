/* =========================================================
   1. إعدادات التواصل (عدّل الرقم والرابط هنا فقط)
   ========================================================= */
const CONTACT_CONFIG = {
  teacherName: "الأستاذ وليد خنيش",
  whatsappNumber: "213792416551", // ضع رقمك بصيغة دولية بدون + أو فراغات
  messengerUsername: "100063940999700" // ضع اسم مستخدم صفحتك على ماسنجر
};

/* =========================================================
   2. بنك الأسئلة (قابل للتوسع بإضافة كائن جديد فقط)
   ========================================================= */
const QUESTIONS = [
  {
    id: 1,
    category: "التشبيه",
    type: "تحديد نوع التشبيه",
    prompt: "ما نوع الصورة البيانية في العبارة التالية؟",
    quote: "«العُمرُ مِثلُ الضَّيفِ أَوْ كَالطَّيْفِ لَيسَ لَهُ إِقامَهْ»",
    options: [
      "تشبيه مرسل مجمل",
      "تشبيه بليغ",
      "تشبيه تمثيلي",
      "استعارة مكنية"
    ],
    answer: 0,
    explanation: "تشبيه مرسل مجمل؛ لأن أداتا التشبيه «مثل» و«الكاف» مذكورتان (مرسل)، ووجه الشبه محذوف (مجمل)."
  },
  {
    id: 2,
    category: "الاستعارة المكنية",
    type: "استخراج القرينة",
    prompt: "في الاستعارة المكنية الآتية، ما القرينة الدالة على المشبّه به المحذوف؟",
    quote: "«عَضَّنا الدَّهْرُ بِنَابِهِ»",
    options: [
      "كلمة «الدهر»",
      "ضمير «نا»",
      "العض والناب",
      "المعنى الظاهر للجملة"
    ],
    answer: 2,
    explanation: "شُبّه الدهر بحيوان مفترس، وحُذف المشبّه به، وأُبقيت قرينة من لوازمه وهي «العض والناب»."
  },
  {
    id: 3,
    category: "الاستعارة",
    type: "تحديد الصورة البيانية",
    prompt: "ما نوع الصورة البيانية في القول التالي؟",
    quote: "«تَبَسَّمَ الصُّبْحُ بَعْدَ لَيْلٍ دَامِسٍ»",
    options: [
      "كناية عن صفة",
      "استعارة تصريحية",
      "استعارة مكنية",
      "تشبيه مؤكد"
    ],
    answer: 2,
    explanation: "استعارة مكنية؛ حيث شُبّه الصبح بإنسان يبتسم، فحُذف المشبّه به (الإنسان) ورُمز له بلوازمه «تبسّم» على سبيل الاستعارة المكنية."
  },
  {
    id: 4,
    category: "الاستعارة",
    type: "تحديد المشبّه به المحذوف",
    prompt: "في العبارة الآتية استعارة مكنية، بماذا شُبّه «الخبر»؟",
    quote: "«طَارَ الخَبَرُ فِي أَرْجَاءِ المَدِينَةِ»",
    options: [
      "بالنار التي تنتشر",
      "بالطائر الذي يطير",
      "بالماء الذي يتدفق",
      "بالإنسان الذي يجري"
    ],
    answer: 1,
    explanation: "شُبّه الخبر بطائر يطير، وحُذف المشبّه به (الطائر) وأُبقي على لازمه «طار» لبيان سرعة انتشار الخبر."
  },
  {
    id: 5,
    category: "الاستعارة التصريحية",
    type: "تحديد نوع الاستعارة",
    prompt: "ما نوع الصورة البيانية في الآية الكريمة التالية؟",
    quote: "«وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا»",
    options: [
      "تشبيه بليغ",
      "استعارة مكنية",
      "استعارة تصريحية",
      "كناية عن موصوف"
    ],
    answer: 2,
    explanation: "استعارة تصريحية؛ حيث شُبّه دين الله تعالى وعهده بـ «الحبل»، وحُذف المشبّه (الدين) وصُرّح بلفظ المشبّه به (حبل)."
  },
  {
    id: 6,
    category: "الكناية",
    type: "تحديد المعنى المقصود",
    prompt: "ما نوع الكناية ومعناها في العبارة التالية؟",
    quote: "«فُلَانٌ نَقِيُّ الثَّوْبِ»",
    options: [
      "كناية عن صفة (النزاهة والطهارة)",
      "كناية عن موصوف (الإنسان النظيف)",
      "كناية عن نسبة (الجمال)",
      "تشبيه مجمل"
    ],
    answer: 0,
    explanation: "كناية عن صفة هي النزاهة والشرف وبراءة النفس من العيوب، مع جواز إرادة المعنى الحقيقي."
  },
  {
    id: 7,
    category: "الكناية",
    type: "تحديد المعنى المقصود",
    prompt: "على أي صفة تدل الكناية في قول العرب؟",
    quote: "«فُلَانٌ كَثِيرُ الرَّمَادِ»",
    options: [
      "الشجاعة والإقدام",
      "الكرم والجود",
      "الحكمة والرزانة",
      "البخل والتقتير"
    ],
    answer: 1,
    explanation: "كناية عن صفة الكرم؛ لأن كثرة الرماد تلزم عن كثرة إيقاد النار للطبخ وإكرام الضيوف."
  },
  {
    id: 8,
    category: "الكناية",
    type: "تحديد نوع الكناية",
    prompt: "ما نوع الكناية في العبارة التالية؟",
    quote: "«المَجْدُ يَمْشِي فِي رِكَابِهِ»",
    options: [
      "كناية عن صفة",
      "كناية عن موصوف",
      "كناية عن نسبة",
      "استعارة تصريحية"
    ],
    answer: 2,
    explanation: "كناية عن نسبة؛ لأننا لم ننسب المجد إلى الشخص مباشرة، بل نسبناه إلى ما يتصل به وهو «ركابه»."
  },
  {
    id: 9,
    category: "التشبيه",
    type: "تحديد نوع التشبيه",
    prompt: "ما نوع التشبيه في العبارة التالية؟",
    quote: "«العِلْمُ نُورٌ»",
    options: [
      "تشبيه تام الأركان",
      "تشبيه مرسل مجمل",
      "تشبيه بليغ",
      "استعارة مكنية"
    ],
    answer: 2,
    explanation: "تشبيه بليغ؛ لأنه ذُكر فيه الطرفان فقط (المشبّه: العلم، والمشبّه به: نور) وحُذفت الأداة ووجه الشبه."
  },
  {
    id: 10,
    category: "الكناية",
    type: "تحديد نوع الكناية",
    prompt: "ما نوع الكناية في التعبير التالي؟",
    quote: "«أَبُو البَشَرِ» / «لُغَةُ الضَّادِ»",
    options: [
      "كناية عن صفة",
      "كناية عن موصوف",
      "كناية عن نسبة",
      "استعارة تصريحية"
    ],
    answer: 1,
    explanation: "كناية عن موصوف؛ فـ«أبو البشر» كناية عن سيدنا آدم عليه السلام، و«لغة الضاد» كناية عن اللغة العربية."
  }
];

/* =========================================================
   3. عناصر الصفحة والمتغيرات
   ========================================================= */
let currentIndex = 0;
let score = 0;
let answered = false;

const progressText = document.getElementById("progress-text");
const scoreLive = document.getElementById("score-live");
const progressFill = document.getElementById("progress-fill");

const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("result-card");
const siteFooter = document.getElementById("site-footer");

const questionCategory = document.getElementById("question-category");
const questionType = document.getElementById("question-type");
const questionPrompt = document.getElementById("question-prompt");
const questionQuote = document.getElementById("question-quote");
const optionsContainer = document.getElementById("options-container");

const feedbackBox = document.getElementById("feedback-box");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackExplanation = document.getElementById("feedback-explanation");
const nextBtn = document.getElementById("next-btn");

const finalScore = document.getElementById("final-score");
const finalPercentage = document.getElementById("final-percentage");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");

/* =========================================================
   4. دوال الروابط والتواصل
   ========================================================= */
function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function buildMessengerUrl() {
  return `https://m.me/${CONTACT_CONFIG.messengerUsername}`;
}

function initContactLinks() {
  const defaultMsg = `مرحبًا ${CONTACT_CONFIG.teacherName}، أرغب في الاستفسار والتسجيل في دروس الدعم في اللغة العربية.`;
  document.getElementById("footer-whatsapp-btn").href = buildWhatsAppUrl(defaultMsg);
  document.getElementById("footer-messenger-btn").href = buildMessengerUrl();
  document.getElementById("result-messenger-btn").href = buildMessengerUrl();
}

/* =========================================================
   5. منطق عرض الأسئلة والتصحيح
   ========================================================= */
function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  answered = false;

  progressText.textContent = `السؤال ${currentIndex + 1} من ${QUESTIONS.length}`;
  scoreLive.textContent = `النتيجة: ${score}`;
  progressFill.style.width = `${(currentIndex / QUESTIONS.length) * 100}%`;

  questionCategory.textContent = q.category;
  questionType.textContent = q.type;
  questionPrompt.textContent = q.prompt;
  questionQuote.textContent = q.quote;

  optionsContainer.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => handleAnswer(index, btn));
    optionsContainer.appendChild(btn);
  });

  feedbackBox.className = "feedback-box hidden";
  nextBtn.classList.add("hidden");
  nextBtn.textContent =
    currentIndex === QUESTIONS.length - 1 ? "عرض النتيجة النهائية" : "السؤال التالي";
}

function handleAnswer(selectedIndex, selectedBtn) {
  if (answered) return;
  answered = true;

  const q = QUESTIONS[currentIndex];
  const allButtons = optionsContainer.querySelectorAll(".option-btn");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add("correct");
  });

  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) {
    score++;
    scoreLive.textContent = `النتيجة: ${score}`;
    feedbackBox.className = "feedback-box success";
    feedbackTitle.textContent = "إجابة صحيحة! أحسنت.";
  } else {
    selectedBtn.classList.add("wrong");
    feedbackBox.className = "feedback-box error";
    feedbackTitle.textContent = "إجابة غير صحيحة، إليك التوضيح:";
  }

  feedbackExplanation.textContent = q.explanation;
  nextBtn.classList.remove("hidden");
}

function showResult() {
  quizCard.classList.add("hidden");
  siteFooter.classList.add("hidden");
  resultCard.classList.remove("hidden");
  progressFill.style.width = "100%";

  const percentage = Math.round((score / QUESTIONS.length) * 100);
  finalScore.textContent = `${score} / ${QUESTIONS.length}`;
  finalPercentage.textContent = `${percentage}%`;

  if (percentage >= 80) {
    resultMessage.textContent = "ممتاز! تحكم رائع في الصور البيانية، واصل بهذا المستوى المشرف.";
  } else if (percentage >= 50) {
    resultMessage.textContent = "أداء جيد! بقليل من المراجعة والتدريب ستصل إلى العلامة الكاملة.";
  } else {
    resultMessage.textContent = "لا بأس، هذه فرصة ممتازة لمراجعة القواعد الأساسية والتدرب أكثر.";
  }

  const resultMsg = `مرحبًا ${CONTACT_CONFIG.teacherName}، أتممت تمرين الصور البيانية ونتيجتي ${score}/${QUESTIONS.length} (${percentage}%). أرغب في التسجيل في دروس الدعم في اللغة العربية.`;
  document.getElementById("result-whatsapp-btn").href = buildWhatsAppUrl(resultMsg);
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  siteFooter.classList.remove("hidden");
  renderQuestion();
});

/* تشغيل التمرين */
initContactLinks();
renderQuestion();