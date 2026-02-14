document.addEventListener("DOMContentLoaded", function(){

  const nameScreen = document.getElementById('nameScreen');
  const startBtn = document.getElementById('startBtn');
  const userNameInput = document.getElementById('userName');

  const instructions = document.getElementById('instructions');
  const nextToTable = document.getElementById('nextToTable');

  const mainScreen = document.getElementById('mainScreen');
  const welcomeMsg = document.getElementById('welcomeMsg');
  const tableContainer = document.getElementById('tableContainer');
  const finalizeBtn = document.getElementById('finalizeBtn');

  const congratsScreen = document.getElementById('congratsScreen');
  const finalUserName = document.getElementById('finalUserName');
  const finalMessage = document.getElementById('finalMessage');

  const popup = document.getElementById('popup');
  const popupMessage = document.getElementById('popupMessage');

  let userName = localStorage.getItem('userName') || '';

  const daysData = [
    {day:1, verses:"1-16"}, {day:2, verses:"17-24"}, {day:3, verses:"25-29"},
    {day:4, verses:"30-37"}, {day:5, verses:"38-48"}, {day:6, verses:"49-57"},
    {day:7, verses:"مراجعه ما سبق"}, {day:8, verses:"58-61"},
    {day:9, verses:"62-69"}, {day:10, verses:"70-76"},
    {day:11, verses:"77-83"}, {day:12, verses:"84-88"},
    {day:13, verses:"89-93"}, {day:14, verses:"مراجعة ما سبق"},
    {day:15, verses:"94-101"}, {day:16, verses:"102-105"}, {day:17, verses:"106-112"},
    {day:18, verses:"113-119"}, {day:19, verses:"120-126"}, {day:20, verses:"127-134"},
    {day:21, verses:"مراجعة ما سبق"}, {day:22, verses:"135-141"}, {day:23, verses:"142-145"},
    {day:24, verses:"146-153"}, {day:25, verses:"154-163"}, {day:26, verses:"164-169"},
    {day:27, verses:"170-176"}, {day:28, verses:"مراجعة ما سبق"},
    {day:29, verses:"177-181"}, {day:30, verses:"182-186"}, {day:31, verses:"187-190"},
    {day:32, verses:"191-196"}, {day:33, verses:"197-202"}, {day:34, verses:"203-210"},
    {day:35, verses:"مراجعة ما سبق"}, {day:36, verses:"211-215"}, {day:37, verses:"216-219"},
    {day:38, verses:"220-224"}, {day:39, verses:"225-230"}, {day:40, verses:"231-233"},
    {day:41, verses:"234-237"}, {day:42, verses:"مراجعة ما سبق"}, {day:43, verses:"238-245"},
    {day:44, verses:"246-248"}, {day:45, verses:"249-252"}, {day:46, verses:"253-256"},
    {day:47, verses:"257-259"}, {day:48, verses:"260-264"}, {day:49, verses:"مراجعة ما سبق"},
    {day:50, verses:"265-269"}, {day:51, verses:"270-274"}, {day:52, verses:"275-281"},
    {day:53, verses:"282"}, {day:54, verses:"283-286"}, {day:55, verses:"مراجعة ما سبق"}
  ];

  // هنا تضع الـ 55 رسالة للحفظ كاملة كما أرسلتها
  const popupTextsSave = [
    "🤍 يا ___ أنت قادر على حفظ سورة البقرة كاملة بإذن الله.",
    "🌿 ___ كل آية تحفظها تقرّبك خطوة من الجنة.",
    "✨ استمر يا ___، سورة البقرة نور لقلبك.",
    "💛 ___ تعبك اليوم راحة لك يوم القيامة.",
    "📖 يا ___ اجعل سورة البقرة رفيقتك اليومية.",
    "🌸 ___ لا تستصعبها، آية آية ستتمها.",
    "🤲 الله يفتح عليك يا ___ ويثبت حفظك.",
    "🌟 ___ أنت أقوى مما تظن، أكمل الحفظ.",
    "💎 سورة البقرة بركة في حياتك يا ___.",
    "🌿 ___ القليل يوميًا يصنع إنجازًا عظيمًا.",
    "🤍 لا تيأس يا ___، البداية كانت خطوة شجاعة.",
    "📿 ___ حفظك لها حصن لك من الشيطان.",
    "🌼 كل تكرار يثبت الحفظ أكثر يا ___.",
    "✨ ___ تخيّل فرحتك عند إتمامها كاملة.",
    "💛 أنت في طريق عظيم يا ___، واصل.",
    "🌙 ___ اجعل نيتك خالصة لله وسيعينك.",
    "📖 يا ___ كل صفحة تحفظها رفعة لك.",
    "🌟 ___ سورة البقرة شفيعة لك بإذن الله.",
    "🤲 الله يبارك وقتك يا ___ ويعينك.",
    "🌸 ___ لا تستعجل، الثبات أهم من السرعة.",
    "💎 أنت مشروع حافظ للقرآن يا ___.",
    "🌿 ___ اجعلها عادة يومية لا تنقطع.",
    "🤍 ثقتك بالله تكفيك يا ___.",
    "✨ ___ كل آية تحفظها نور في صدرك.",
    "📿 يا ___ تكرارك اليوم استثمار لآخرتك.",
    "🌼 ___ استمر حتى في الأيام الصعبة.",
    "🌙 قيامك بها يزيدها ثباتًا يا ___.",
    "💛 ___ لا تقارن نفسك بغيرك، تقدمك يكفي.",
    "🌟 سورة البقرة عز لك يا ___.",
    "🤲 ___ ربنا يثبت لسانك بالحفظ.",
    "🌸 خطوة صغيرة اليوم يا ___ خير من توقف.",
    "📖 ___ أنت تسير في طريق أهل القرآن.",
    "💎 تعبك الآن فخر لك لاحقًا يا ___.",
    "✨ ___ تذكّر أن البركة في بيت من يقرأها.",
    "🌿 لا تؤجل يا ___، ابدأ الآن.",
    "🤍 ___ أنت قادر بعون الله.",
    "🌼 كل يوم صفحة يا ___ وستصل.",
    "🌙 ___ اجعل لك وردًا ثابتًا.",
    "💛 سورة البقرة حماية لك يا ___.",
    "🌟 ___ استعن بالله ولا تعجز.",
    "📿 يا ___ الحفظ يحتاج صبرًا وأنت أهله.",
    "🤲 ___ الله يشرح صدرك للقرآن.",
    "🌸 لا تضعف يا ___، أنت قريب من هدفك.",
    "✨ ___ كل آية تحفظها صدقة جارية لك.",
    "💎 أنت تختار النور يا ___.",
    "🌿 ___ ثق أن الله يرى سعيك.",
    "🤍 لا توقف السلسلة يا ___ حتى لو آية واحدة.",
    "🌙 ___ أفضل وقت هو الآن.",
    "📖 أنت تبني لنفسك تاج الوقار يا ___.",
    "🌟 ___ استمر وستُبهر نفسك.",
    "💛 سورة البقرة خير وبركة يا ___.",
    "🤲 ___ أسأل الله أن يجعلك من أهلها.",
    "🌸 لا تتراجع يا ___، أنت بدأت فاكمل.",
    "✨ ___ إنجازك قريب بإذن الله.",
    "🤍 يا ___ سيأتي يوم تقول: الحمد لله أني لم أستسلم."
  ];

  // هنا تضع الـ 55 رسالة للمراجعة كاملة كما أرسلتها
  const popupTextsReview = [
    "🌿 يا ___ كل مراجعة تثبت الحفظ في قلبك.",
    "✨ ___ القليل يوميًا أفضل من التوقف الطويل.",
    "📖 استمر يا ___، كل آية تثبت أكثر.",
    "💛 ___ المراجعة بركة ونور للروح.",
    "🤲 يا ___ ربنا يسهّل الحفظ ويثبتك.",
    "🌟 ___ مراجعتك اليوم استثمار لآخرتك.",
    "🌸 ___ تذكّر شعورك بالفخر بعد كل جلسة.",
    "💎 كل تكرار يا ___ يزيد ثباتك.",
    "🌙 ___ لا تنسَ أنك تسير على طريق أهل القرآن.",
    "📿 ___ اليوم فرصة لتقوية الحفظ أكثر.",
    "🤍 ___ استعن بالله في كل مراجعة.",
    "🌿 لا تيأس يا ___، المراجعة تصنع المعجزات.",
    "✨ ___ كل صفحة تقرأها حماية ونور.",
    "💛 ___ ركّز على الثبات، لا السرعة.",
    "🌟 ___ مراجعتك اليومية عادة عظيمة.",
    "📖 يا ___ حتى آية واحدة اليوم تقويك غدًا.",
    "🌸 ___ اجعل لكل يوم وردك الثابت.",
    "🤲 ___ الله يبارك وقتك وجهدك.",
    "💎 ___ المراجعة ترفع الهمة وتقوي القلب.",
    "🌙 كل يوم يا ___ خطوة نحو التمام.",
    "🌿 ___ لا تنتظر الكمال، ابدأ بالثابت.",
    "✨ ___ تذكّر أن كل آية تُقرأ لك أجر.",
    "📿 ___ مراجعتك تثبت الحفظ من النسيان.",
    "🤍 ___ استمر حتى لو شعرت بالكسل.",
    "🌟 ___ المداومة تصنع المعجزات.",
    "💛 ___ اليوم فرصة لتقوية ما حفظته بالأمس.",
    "📖 ___ كل تكرار يعمّق الفهم والحفظ.",
    "🌸 ___ تذكّر هدفك: إتقان سورة البقرة.",
    "🤲 ___ لا تقلل من قوة مراجعة دقيقة واحدة.",
    "💎 ___ مراجعتك اليومية نور لليوم كله.",
    "🌙 ___ تدرّب على الآيات الصعبة أولًا.",
    "🌿 ___ ركّز على الجودة لا الكمية.",
    "✨ ___ المراجعة تثبت الحفظ وتزيد الرضا.",
    "📿 ___ كن صبورًا، كل مراجعة لها أثر.",
    "🤍 ___ اليوم يومك لتثبت الحفظ أكثر.",
    "💛 ___ لا تستسلم أبدًا مهما طال الطريق.",
    "🌟 ___ مراجعتك اليوم سبب لفرحك غدًا.",
    "📖 ___ آية اليوم تذكرك بعظمة القرآن.",
    "🌸 ___ حتى لو دقيقة واحدة، تثبت الحفظ.",
    "🤲 ___ اجعل نيتك خالصة لله في المراجعة.",
    "💎 ___ مراجعتك ترفعك درجات عند الله.",
    "🌙 ___ كل يوم تضيف ثباتًا جديدًا.",
    "🌿 ___ ركّز على الحفظ بانتظام.",
    "✨ ___ لا تنسَ أن كل مراجعة صدقة جارية.",
    "📿 _ أنت أقوى من النسيان يا _.",
    "🤍 ___ اليوم تذكّر ما حفظته وافرِح.",
    "💛 ___ المراجعة تذكّر قلبك بنور الله.",
    "🌟 ___ كل يوم آية تثبت أكثر في ذهنك.",
    "📖 ___ لا تترك سورة البقرة يومًا بدون مراجعة.",
    "🌸 ___ اجعلها عادة يومية، فستثمرها غدًا.",
    "🤲 ___ تذكّر قوة الدعاء قبل المراجعة.",
    "💎 ___ كل مراجعة صغيرة تصنع فرقًا كبيرًا.",
    "🌙 ___ ركّز على الآيات التي تنساها بسهولة.",
    "🌿 _ واصل يا _, النجاح قريب.",
    "✨ ___ اليوم يومك لتثبت الحفظ وتزداد حبًا للقرآن."
  ];

  function showPopup(text){
    popupMessage.innerHTML = text.replace("___", userName);
    popup.classList.remove('hidden');
    // تأثير الفراشات
    const butterflies = popup.querySelector('.butterflies');
    butterflies.innerHTML = '';
    for(let i=0;i<5;i++){
      const b = document.createElement('div');
      b.className = 'butterfly';
      b.style.left = `${Math.random()*80}%`;
      b.style.animationDuration = `${2+Math.random()*2}s`;
      butterflies.appendChild(b);
    }
    setTimeout(()=> popup.classList.add('hidden'), 4000);
  }

  function renderTable(){
    tableContainer.innerHTML = '';
    daysData.forEach((day, index)=>{
      const cell = document.createElement('div');
      cell.classList.add('table-cell');
      cell.innerHTML = `
        <p><strong>اليوم ${day.day}</strong></p>
        <p>الآيات: ${day.verses}</p>
        <textarea placeholder="اكتب ملاحظتك هنا"></textarea>
        <button class="btn saveBtn">تم الحفظ</button>
        <button class="btn reviewBtn">تم المراجعة</button>
      `;
      tableContainer.appendChild(cell);

      const saveBtn = cell.querySelector('.saveBtn');
      const reviewBtn = cell.querySelector('.reviewBtn');
      const noteArea = cell.querySelector('textarea');

      const savedKey = `day${day.day}_saved`;
      const reviewKey = `day${day.day}_review`;
      const noteKey = `day${day.day}_note`;

      if(localStorage.getItem(savedKey)) saveBtn.textContent = "✔ تم الحفظ";
      if(localStorage.getItem(reviewKey)) reviewBtn.textContent = "✔ تم المراجعة";
      if(localStorage.getItem(noteKey)) noteArea.value = localStorage.getItem(noteKey);

      saveBtn.addEventListener('click', ()=>{
        localStorage.setItem(savedKey, true);
        saveBtn.textContent = "✔ تم الحفظ";
        showPopup(popupTextsSave[index % popupTextsSave.length]);
      });

      reviewBtn.addEventListener('click', ()=>{
        localStorage.setItem(reviewKey, true);
        reviewBtn.textContent = "✔ تم المراجعة";
        showPopup(popupTextsReview[index % popupTextsReview.length]);
      });

      noteArea.addEventListener('input', ()=>{
        localStorage.setItem(noteKey, noteArea.value);
      });
    });
  }

  startBtn.addEventListener('click', ()=>{
    const name = userNameInput.value.trim();
    if(!name){ alert("الرجاء إدخال الاسم"); return; }
    userName = name;
    localStorage.setItem('userName', userName);
    nameScreen.classList.add('hidden');
    instructions.classList.remove('hidden');
  });

  nextToTable.addEventListener('click', ()=>{
    instructions.classList.add('hidden');
    mainScreen.classList.remove('hidden');
    welcomeMsg.textContent = `مرحبًا يا ${userName}`;
    renderTable();
  });

  finalizeBtn.addEventListener('click', ()=>{
    mainScreen.classList.add('hidden');
    congratsScreen.classList.remove('hidden');
    finalUserName.textContent = userName;
    finalMessage.innerHTML = `
السلام عليكم ورحمة الله وبركاته،<br>
يا ${userName}، اليوم أكتب لك هذه الرسالة بعد أن أتممت حفظ سورة البقرة بالكامل. لا أخفي عليك، المشوار لم يكن سهلًا، وكان مليئًا بالتحديات واللحظات التي شعرت فيها بالإرهاق أو الملل، لكنك صبرت وأتممت حفظ هذا النور العظيم، فهنيئًا لك على هذا الإنجاز الكبير.<br>
تذكّر أن الحفظ ليس مجرد كلمات على الورق، بل هو حصن للقلب، ونور للروح، وبركة في الدنيا والآخرة. كل آية حفظتها هي خطوة نحو رضا الله، وكل مراجعة قمت بها كانت استثمارًا عظيمًا لنفسك.<br>
ملاحظة من صانع الموقع: عملت هذه المنصة لتكون دعمًا وتشجيعًا لكل من يسعى لحفظ القرآن، والآن أشعر بسعادة كبيرة برؤيتك تصل إلى هذه المرحلة.<br>
${userName}، تذكّر أن النجاح لا يقاس فقط بإتمام الحفظ، بل بالإصرار والمثابرة على المراجعة، لذلك استمر دائمًا على هذا الطريق، وابقَ قريبًا من كتاب الله توجك الله بنوره.<br>
وأخيرًا: لا تنسوا دعواتكم، ولاء بمعدل 95، الوظائف الحلوة، وكل خير 🌟… وأحبكم، والله يجمعنا في جناته 🤍.
    `;
    // إضافة قصاصات الورق عند الإتمام
    const confettiContainer = congratsScreen.querySelector('.confetti');
    confettiContainer.innerHTML = '';
    for(let i=0;i<50;i++){
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      c.style.left = `${Math.random()*100}%`;
      c.style.backgroundColor = `hsl(${Math.random()*360},80%,60%)`;
      confettiContainer.appendChild(c);
    }
  });

  if(userName){
    nameScreen.classList.add('hidden');
    instructions.classList.remove('hidden');
  }

});
