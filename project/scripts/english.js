/* Data and interactions shared across the buildless course project. */
const storageKey = `easy-english-progress-v1`;
const words = [
  {id:1,word:`jacket`,sound:`JAK-it`,category:`clothes`,meaning:`A short outer layer worn over other clothes.`,example:`I am wearing a blue jacket.`},
  {id:2,word:`jeans`,sound:`jeenz`,category:`clothes`,meaning:`Trousers made from denim.`,example:`She is wearing jeans today.`},
  {id:3,word:`cap`,sound:`kap`,category:`clothes`,meaning:`A soft hat with a visor at the front.`,example:`Have you got a red cap?`},
  {id:4,word:`dress`,sound:`dres`,category:`clothes`,meaning:`One piece of clothing with a top and skirt joined together.`,example:`Her dress is green.`},
  {id:5,word:`sweater`,sound:`SWET-er`,category:`clothes`,meaning:`A warm knitted top for the upper body.`,example:`I have got a warm sweater.`},
  {id:6,word:`trainers`,sound:`TRAY-nerz`,category:`clothes`,meaning:`Comfortable shoes used for sport or everyday wear.`,example:`These trainers are comfortable.`},
  {id:7,word:`trousers`,sound:`TROW-zerz`,category:`clothes`,meaning:`Clothing that covers both legs down to the ankles.`,example:`He is wearing black trousers.`},
  {id:8,word:`shorts`,sound:`shorts`,category:`clothes`,meaning:`Clothing for the legs that ends near or above the knees.`,example:`I wear shorts on warm days.`},
  {id:9,word:`coffee`,sound:`KOF-ee`,category:`food`,meaning:`A drink made from roasted coffee beans.`,example:`Can I have a coffee, please?`},
  {id:10,word:`bread`,sound:`bred`,category:`food`,meaning:`A food made from flour and usually baked.`,example:`I would like some bread.`},
  {id:11,word:`water`,sound:`WAW-ter`,category:`food`,meaning:`A clear liquid that we drink.`,example:`A glass of water, please.`},
  {id:12,word:`apple`,sound:`AP-ul`,category:`food`,meaning:`A round fruit with red, green, or yellow skin.`,example:`I eat an apple every day.`},
  {id:13,word:`rice`,sound:`ryss`,category:`food`,meaning:`Small grains cooked and eaten as food.`,example:`We are having rice for dinner.`},
  {id:14,word:`cheese`,sound:`cheez`,category:`food`,meaning:`A food made from milk, often eaten in slices.`,example:`I like cheese in my sandwich.`},
  {id:15,word:`soup`,sound:`soop`,category:`food`,meaning:`A liquid food made with vegetables, meat, or other ingredients.`,example:`This soup is hot.`},
  {id:16,word:`tea`,sound:`tee`,category:`food`,meaning:`A drink usually made by putting tea leaves in hot water.`,example:`Do you like tea?`},
  {id:17,word:`reading`,sound:`REE-ding`,category:`hobbies`,meaning:`Looking at written words and understanding them.`,example:`I like reading in the evening.`},
  {id:18,word:`cooking`,sound:`KOOK-ing`,category:`hobbies`,meaning:`Preparing food using heat.`,example:`She likes cooking for friends.`},
  {id:19,word:`swimming`,sound:`SWIM-ing`,category:`hobbies`,meaning:`Moving through water using your body.`,example:`Do you like swimming?`},
  {id:20,word:`dancing`,sound:`DAN-sing`,category:`hobbies`,meaning:`Moving your body to music.`,example:`We like dancing together.`},
  {id:21,word:`drawing`,sound:`DRAW-ing`,category:`hobbies`,meaning:`Making a picture with a pencil, pen, or similar tool.`,example:`I enjoy drawing animals.`},
  {id:22,word:`walking`,sound:`WAW-king`,category:`hobbies`,meaning:`Moving on foot at a regular pace.`,example:`I like walking in the park.`},
  {id:23,word:`cycling`,sound:`SY-kling`,category:`hobbies`,meaning:`Riding a bicycle.`,example:`He likes cycling at weekends.`},
  {id:24,word:`gardening`,sound:`GAR-den-ing`,category:`hobbies`,meaning:`Growing and looking after plants.`,example:`My grandmother likes gardening.`}
];
const questions = [
  {prompt:`Which word means trousers made from denim?`,options:[`Jeans`,`A cap`,`A sweater`],answer:0,why:`Jeans are trousers made from denim. Try: “I am wearing jeans.”`},
  {prompt:`Complete: She ___ wearing a jacket.`,options:[`am`,`is`,`are`],answer:1,why:`Use “is” with she: “She is wearing a jacket.”`},
  {prompt:`Which word means preparing food using heat?`,options:[`Reading`,`Cycling`,`Cooking`],answer:2,why:`Cooking means preparing food using heat. “I like cooking.”`},
  {prompt:`You own a cap, but it is in your wardrobe. What can you say?`,options:[`I am wearing a cap.`,`I have got a cap.`,`I is wearing a cap.`],answer:1,why:`“Have got” expresses possession. “Wearing” describes clothes on your body now.`},
  {prompt:`Choose the correct negative sentence.`,options:[`I don't wearing a jacket.`,`I not wearing a jacket.`,`I am not wearing a jacket.`],answer:2,why:`Put “not” after “am”: “I am not wearing a jacket.”`},
  {prompt:`Complete: Do you like ___ in the pool?`,options:[`swimming`,`swim`,`swims`],answer:0,why:`For this activity pattern, use like + -ing: “Do you like swimming?”`}
];

function readProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) || `null`);
    return {saved:Array.isArray(raw?.saved) ? raw.saved.filter(id => words.some(word => word.id === id)) : [],best:Number.isInteger(raw?.best) && raw.best >= 0 && raw.best <= questions.length ? raw.best : null,attempts:Number.isInteger(raw?.attempts) && raw.attempts >= 0 ? raw.attempts : 0,plan:raw?.plan && typeof raw.plan.name === `string` && [`vocabulary`,`grammar`,`speaking`].includes(raw.plan.focus) && [5,10,15].includes(raw.plan.minutes) ? raw.plan : null};
  } catch {return {saved:[],best:null,attempts:0,plan:null};}
}
let progress = readProgress();
function saveProgress() {
  try {localStorage.setItem(storageKey, JSON.stringify(progress)); return true;}
  catch {return false;}
}
function setupNavigation() {
  const menu = document.querySelector(`.menu-toggle`);
  const nav = document.querySelector(`#site-nav`);
  menu?.addEventListener(`click`, () => {
    const open = menu.getAttribute(`aria-expanded`) !== `true`;
    menu.setAttribute(`aria-expanded`, `${open}`);
    nav.classList.toggle(`open`, open);
  });
  document.addEventListener(`keydown`, event => {
    if (event.key === `Escape` && nav?.classList.contains(`open`)) {
      menu.setAttribute(`aria-expanded`, `false`);
      nav.classList.remove(`open`);
      menu.focus();
    }
  });
  document.querySelector(`#year`).textContent = `${new Date().getFullYear()}`;
}
function updateProgressDisplay() {
  const best = document.querySelector(`#best-score`);
  if (best) {
    best.textContent = progress.best === null ? `—` : `${progress.best}/${questions.length}`;
    document.querySelector(`#attempt-count`).textContent = `${progress.attempts}`;
    document.querySelector(`#progress-saved`).textContent = `${progress.saved.length}`;
  }
  const count = document.querySelector(`#saved-count`);
  if (count) count.textContent = `${progress.saved.length}`;
}
function setupVocabulary() {
  const grid = document.querySelector(`#word-grid`);
  if (!grid) return;
  let category = `all`;
  let limit = 6;
  const search = document.querySelector(`#word-search`);
  const more = document.querySelector(`#load-more`);
  function renderWords() {
    const query = search.value.trim().toLowerCase();
    const selected = words.filter(word => (category === `all` || (category === `saved` ? progress.saved.includes(word.id) : word.category === category)) && `${word.word} ${word.meaning}`.toLowerCase().includes(query));
    grid.innerHTML = selected.length ? selected.slice(0,limit).map(word => {
      const saved = progress.saved.includes(word.id);
      const topic = word.category === `hobbies` ? `FREE TIME` : word.category === `food` ? `FOOD & DRINK` : `CLOTHES`;
      return `<article class="word-card"><div class="word-top"><span class="label">${topic}</span><button class="save-button" type="button" data-save="${word.id}" aria-label="${saved ? `Unsave` : `Save`} ${word.word}" aria-pressed="${saved}">${saved ? `Saved ✓` : `Save +`}</button></div><h3>${word.word}</h3><p class="pronunciation">Say it: ${word.sound}</p><p class="meaning">${word.meaning}</p><p class="word-example">${word.example}</p><button class="audio-button" type="button" data-listen="${word.id}">Listen to ${word.word} <span aria-hidden="true">▷</span></button></article>`;
    }).join(``) : `<div class="empty-state"><h3>${category === `saved` ? `Your collection starts with one word.` : `No words found just yet.`}</h3><p>${category === `saved` ? `Choose All words and use a Save button to keep a useful word here.` : `Try a shorter search or choose a different topic.`}</p></div>`;
    document.querySelector(`#word-status`).textContent = `Showing ${Math.min(limit,selected.length)} of ${selected.length} words${category === `saved` ? ` in your collection` : ``}.`;
    more.hidden = selected.length <= limit;
    updateProgressDisplay();
  }
  document.querySelectorAll(`[data-filter]`).forEach(button => button.addEventListener(`click`, () => {
    category = button.dataset.filter; limit = 6;
    document.querySelectorAll(`[data-filter]`).forEach(item => {item.classList.toggle(`active`,item === button);item.setAttribute(`aria-pressed`,`${item === button}`);});
    renderWords();
  }));
  search.addEventListener(`input`, () => {limit = 6; renderWords();});
  more.addEventListener(`click`, () => {limit += 6; renderWords();});
  grid.addEventListener(`click`, event => {
    const save = event.target.closest(`[data-save]`);
    const listen = event.target.closest(`[data-listen]`);
    if (save) {
      const id = Number(save.dataset.save);
      progress.saved = progress.saved.includes(id) ? progress.saved.filter(item => item !== id) : [...progress.saved,id];
      const persisted = saveProgress();
      renderWords();
      const replacement = grid.querySelector(`[data-save="${id}"]`);
      if (replacement) replacement.focus();
      else document.querySelector(`[data-filter="saved"]`).focus();
      if (!persisted) document.querySelector(`#word-status`).textContent = `Your selection works for this visit, but browser storage is unavailable.`;
    }
    if (listen) speakWord(words.find(word => word.id === Number(listen.dataset.listen)).word);
  });
  renderWords();
}
function speakWord(word) {
  const status = document.querySelector(`#audio-status`);
  if (!(`speechSynthesis` in window)) {status.textContent = `Audio is not supported in this browser. Use the Say it guide on each card.`;return;}
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = `en-GB`; utterance.rate = 0.85;
  const voice = window.speechSynthesis.getVoices().find(item => item.lang === `en-GB`) || window.speechSynthesis.getVoices().find(item => item.lang.startsWith(`en`));
  if (voice) utterance.voice = voice;
  utterance.onstart = () => {status.textContent = `Playing: ${word}.`;};
  utterance.onend = () => {status.textContent = `Now try saying “${word}” yourself.`;};
  utterance.onerror = () => {status.textContent = `Audio is unavailable right now. Use the Say it guide on the card.`;};
  window.speechSynthesis.speak(utterance);
}
function setupQuiz() {
  const area = document.querySelector(`#quiz-area`);
  if (!area) return;
  let position = 0;
  let score = 0;
  let checked = false;
  function showQuestion() {
    const question = questions[position]; checked = false;
    document.querySelector(`#quiz-title`).textContent = `One question at a time.`;
    document.querySelector(`#quiz-description`).hidden = true;
    document.querySelector(`#quiz-step`).textContent = `Question ${position+1} of ${questions.length}`;
    area.innerHTML = `<form id="quiz-form"><fieldset><legend tabindex="-1" id="question-prompt">${question.prompt}</legend>${question.options.map((option,index) => `<label class="quiz-option"><input type="radio" name="answer" value="${index}" required> <span>${option}</span></label>`).join(``)}</fieldset><button class="button" type="submit">Check my answer</button></form><div id="answer-feedback" role="status"></div><button id="next-question" type="button" class="button" hidden>${position === questions.length-1 ? `See my result` : `Next question →`}</button>`;
    document.querySelector(`#question-prompt`).focus();
    document.querySelector(`#quiz-form`).addEventListener(`submit`,event => {
      event.preventDefault();if (checked) return;checked = true;
      const selected = Number(new FormData(event.currentTarget).get(`answer`));
      const correct = selected === question.answer;
      if (correct) score += 1;
      event.currentTarget.querySelectorAll(`input,button`).forEach(input => {input.disabled = true;});
      const feedback = document.querySelector(`#answer-feedback`);
      feedback.className = `feedback ${correct ? `correct` : `incorrect`}`;
      feedback.textContent = `${correct ? `That's right!` : `A useful one to practise.`} ${question.why}`;
      document.querySelector(`#next-question`).hidden = false;
      document.querySelector(`#next-question`).focus();
    });
    document.querySelector(`#next-question`).addEventListener(`click`,() => {position += 1;if(position < questions.length) showQuestion();else finishQuiz();});
  }
  function finishQuiz() {
    progress.attempts += 1;progress.best = Math.max(progress.best ?? 0,score);const stored = saveProgress();
    updateProgressDisplay();document.querySelector(`#quiz-step`).textContent = `Practice complete`;
    document.querySelector(`#quiz-title`).textContent = score === questions.length ? `Look at you go!` : `That's a little progress.`;
    area.innerHTML = `<p class="score-big">${score} / ${questions.length}</p><p>${score >= 4 ? `You're building a useful foundation. Try these patterns in a conversation today.` : `Every answer is a chance to learn. Revisit the grammar examples, then try again.`}</p><p class="small">${stored ? `Your best score is saved in this browser.` : `Your score could not be saved because browser storage is unavailable.`}</p><div class="button-row"><button class="button" id="restart-quiz" type="button">Try again</button><a class="text-link" href="grammar.html">Review the lessons →</a></div>`;
    document.querySelector(`#restart-quiz`).focus();
    document.querySelector(`#restart-quiz`).addEventListener(`click`,() => {position=0;score=0;showQuestion();});
  }
  document.querySelector(`#start-quiz`).addEventListener(`click`,showQuestion);
}
function setupPlan() {
  const form = document.querySelector(`#plan-form`); if (!form) return;
  const result = document.querySelector(`#plan-result`);
  const clear = document.querySelector(`#clear-plan`);
  function displayPlan(saved) {
    const focusNames = {vocabulary:`everyday vocabulary`,grammar:`simple grammar`,speaking:`speaking confidence`};
    result.textContent = `${saved ? `Saved` : `For this visit`}: ${progress.plan.name}, your goal is ${progress.plan.minutes} minutes of ${focusNames[progress.plan.focus]} each day. Start with one activity today.`;
    clear.hidden = false;
  }
  if(progress.plan) {
    form.elements.learnerName.value = progress.plan.name;
    form.elements.focus.value = progress.plan.focus;
    form.elements.minutes.value = `${progress.plan.minutes}`;
    displayPlan(true);
  }
  form.addEventListener(`submit`,event => {
    event.preventDefault();const data=new FormData(form);const name=data.get(`learnerName`).trim();
    if(!name){form.elements.learnerName.setCustomValidity(`Please enter a name, not just spaces.`);form.elements.learnerName.reportValidity();return;}
    progress.plan={name,focus:data.get(`focus`),minutes:Number(data.get(`minutes`))};displayPlan(saveProgress());
  });
  form.elements.learnerName.addEventListener(`input`,() => form.elements.learnerName.setCustomValidity(``));
  clear.addEventListener(`click`,() => {progress.plan=null;const saved=saveProgress();form.reset();result.textContent=saved ? `Your study plan has been removed from this browser.` : `Your plan was cleared for this visit. Browser storage is unavailable.`;clear.hidden=true;form.elements.learnerName.focus();});
}
setupNavigation();
updateProgressDisplay();
setupVocabulary();
setupQuiz();
setupPlan();
