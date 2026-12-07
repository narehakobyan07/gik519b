// 1. Կայքի անուն և տարբերակ
const siteName = "Երաժշտական դպրոց «Մելոդիա»";
const version = "1.0";
console.log(`Կայք՝ ${siteName}, տարբերակ՝ ${version}`);

// 2. Տևողությունները՝ րոպեներով (index.html-ի 6 դասերի քարտերը՝
// դաշնամուր, կիթառ, ջութակ, վոկալ, ֆլեյտա, թմբուկ)
const durations = [60, 45, 60, 50, 45, 45];

// 3. Շեմային արժեքի ստացում և ստուգում
const rawInput = prompt("Մուտքագրեք շեմային տևողությունը (րոպե):");
let threshold = null; // մնում է null, եթե մուտքը անվավեր է
let errorMessage = "";

if (rawInput === null) {
  errorMessage = "Մուտքը չեղարկվել է (Cancel):";
} else if (rawInput === "") {
  errorMessage = "Դատարկ մուտք. մուտքագրեք թիվ:";
} else if (rawInput.trim() === "") {
  errorMessage = "Մուտքը պարունակում է միայն բացատներ:";
} else {
  const value = Number(rawInput.trim());
  if (!Number.isFinite(value)) {
    errorMessage = "Մուտքը թիվ չէ:";
  } else if (value < 0) {
    errorMessage = "Շեմը չի կարող բացասական լինել:";
  } else {
    threshold = value;
  }
}

if (threshold === null) {
  console.log("Անվավեր մուտք. " + errorMessage + " Հաշվարկը չի կատարվել:");
} else {
  console.log(`Շեմ՝ ${threshold} րոպե`);

  // 4. Առաջին քարտի համեմատումը շեմի հետ
  const first = durations[0];
  if (first > threshold) {
    console.log(`Քարտ 1-ի տևողությունը (${first} ր) մեծ է շեմից:`);
  } else if (first === threshold) {
    console.log(`Քարտ 1-ի տևողությունը (${first} ր) հավասար է շեմին:`);
  } else {
    console.log(`Քարտ 1-ի տևողությունը (${first} ր) փոքր է շեմից:`);
  }

  // 5. Գումար, առավելագույն, շեմից մեծերի քանակ
  let total = 0;
  let max = durations[0];
  let countAbove = 0;
  for (const d of durations) {
    total += d;
    if (d > max) {
      max = d;
    }
    if (d > threshold) {
      countAbove++;
    }
  }
  console.log(`Գումարը՝ ${total} ր`);
  console.log(`Առավելագույնը՝ ${max} ր`);
  console.log(`Շեմից մեծ արժեքների քանակը՝ ${countAbove}`);

  // 6. Յուրաքանչյուր քարտի արտածում
  for (let i = 0; i < durations.length; i++) {
    console.log(`Քարտ ${i + 1}՝ ${durations[i]} ր`);
  }

  // Հատուկ դեպքեր
  let allEqual = true;
  for (const d of durations) {
    if (d !== durations[0]) {
      allEqual = false;
    }
  }
  if (allEqual) {
    console.log("Բոլոր արժեքները հավասար են:");
  }
  if (countAbove === 0) {
    console.log("Շեմից մեծ արժեք չկա:");
  }
}
// =====================================================
// Երաժշտական դպրոց «Մելոդիա»
// Ֆունկցիաներ, օբյեկտներ, զանգվածներ և JSON
// =====================================================

// 1. Տվյալներ. երաժշտական դասեր (id-ները եզակի են)
//    category՝ գործիք, value՝ տևողություն (րոպե)
const items = [
  {
    id: 1,
    title: "Դաշնամուրի դաս",
    description: "Հիմնական հնչյուններ և պարզ մեղեդիներ սկսնակների համար։",
    image: "images/piano.jpg",
    alt: "Դաշնամուր",
    category: "Դաշնամուր",
    value: 45,
    isNew: true
  },
  {
    id: 2,
    title: "Կիթառի դաս",
    description: "Ակորդներ և ուղեկցություն երգին։",
    image: "images/guitar.jpg",
    alt: "Ակուստիկ կիթառ",
    category: "Կիթառ",
    value: 60,
    isNew: false
  },
  {
    id: 3,
    title: "Ջութակի դաս",
    description: "Աղեղի տեխնիկա և ինտոնացիա։",
    image: "images/violin.jpg",
    alt: "Ջութակ",
    category: "Ջութակ",
    value: 50,
    isNew: false
  },
  {
    id: 4,
    title: "Դհոլի դաս",
    description: "Ռիթմի զգացողություն և ավանդական հարվածներ։",
    image: "images/dhol.jpg",
    alt: "Դհոլ",
    category: "Հարվածային",
    value: 30,
    isNew: true
  },
  {
    id: 5,
    title: "Դուդուկի դաս",
    description: "Շնչառություն և ազգային մեղեդիների կատարում։",
    image: "images/duduk.jpg",
    alt: "Դուդուկ",
    category: "Փողային",
    value: 40,
    isNew: false
  },
  {
    id: 6,
    title: "Վոկալի դաս",
    description: "Ձայնի դրվածք, շնչառություն և արտահայտչականություն։",
    image: "images/vocal.jpg",
    alt: "Խոսափող",
    category: "Վոկալ",
    value: 45,
    isNew: true
  }
];

// 2. Սովորական function հայտարարություն. value դաշտերի գումար
function sumValues(list) {
  let sum = 0;
  for (let i = 0; i < list.length; i++) {
    sum += list[i].value;
  }
  return sum;               // դատարկ զանգվածի համար՝ 0
}

// 3. Սլաքային ֆունկցիա. միջին արժեք
const averageValue = (list) =>
  list.length === 0 ? 0 : sumValues(list) / list.length;

// 4. map և filter (items-ը չի փոխվում)
const getTitles = (list) => list.map((item) => item.title);
const filterAbove = (list, threshold) =>
  list.filter((item) => item.value > threshold);

// 5. find. որոնում ըստ id-ի (չգտնելու դեպքում՝ undefined)
const findById = (list, id) => list.find((item) => item.id === id);

// Ցուցադրում է գտնված օբյեկտը կամ հաղորդագրություն՝ ստուգելով նախքան դաշտերին դիմելը
function showLesson(id) {
  const lesson = findById(items, id);
  if (lesson === undefined) {
    console.log(`id = ${id}. դաս չի գտնվել`);
    return;
  }
  console.log(`id = ${id}. ${lesson.title}, ${lesson.value} րոպե`);
}

// 6. JSON. stringify և parse
function jsonDemo() {
  const jsonText = JSON.stringify(items);
  const restored = JSON.parse(jsonText);

  console.log("items-ի տիպը:", typeof items, "| Array.isArray:", Array.isArray(items));
  console.log("jsonText-ի տիպը:", typeof jsonText);
  console.log("restored-ի տիպը:", typeof restored, "| Array.isArray:", Array.isArray(restored));
  console.log("JSON տողի սկիզբը:", jsonText.slice(0, 80) + "...");

  // Համեմատում ենք դաշտերով (օբյեկտները տարբեր հղումներ են, ուստի === չի օգտագործվում)
  let same = restored.length === items.length;
  for (let i = 0; i < items.length && same; i++) {
    if (
      restored[i].id !== items[i].id ||
      restored[i].title !== items[i].title ||
      restored[i].value !== items[i].value ||
      restored[i].isNew !== items[i].isNew
    ) {
      same = false;
    }
  }
  console.log("Վերականգնված տվյալները համընկնում են:", same);
  console.log("restored[0] === items[0]:", restored[0] === items[0], "(տարբեր օբյեկտներ)");
}


function demoBasics() {
  const input = prompt("Մուտքագրեք շեմը (րոպե):");
  if (input === null) {
    console.log("Չեղարկվեց (Cancel)");
    return;
  }
  if (input.trim() === "" || isNaN(Number(input))) {
    console.log("Սխալ մուտք. պետք է թիվ լինի");
    return;
  }
  const threshold = Number(input);
  const above = filterAbove(items, threshold);
  console.log(`Շեմ: ${threshold}`);
  console.log(`Գումար: ${sumValues(items)}`);
  console.log(`Առավելագույն: ${Math.max(...items.map((i) => i.value))}`);
  console.log(`Շեմից մեծ դասերի քանակ: ${above.length}`);
}

// ---------------- Փորձարկումներ (console) ----------------
function runTests() {
  console.log("=== Գումար և միջին ===");
  console.log("Գումար:", sumValues(items));                 // 270
  console.log("Միջին:", averageValue(items));               // 45
  console.log("Դատարկ զանգված, գումար:", sumValues([]));    // 0
  console.log("Դատարկ զանգված, միջին:", averageValue([]));  // 0

  console.log("=== map ===");
  console.log(getTitles(items));
  console.log("Դատարկ:", getTitles([]));

  console.log("=== filter (շեմ 40) ===");
  console.log(filterAbove(items, 40).map((i) => i.title));
  console.log("Շեմ 100:", filterAbove(items, 100));         // []

  console.log("=== find ===");
  showLesson(3);      // գտնվում է
  showLesson(99);     // չի գտնվում
  console.log("findById([], 1):", findById([], 1));        // undefined

  console.log("=== JSON ===");
  jsonDemo();

  console.log("items-ի երկարությունը (չի փոխվել):", items.length);
}

runTests();

// Կոճակ ցուցադրման համար (եթե էջում կա id="demoBtn")
const demoBtn = document.getElementById("demoBtn");
if (demoBtn) {
  demoBtn.addEventListener("click", demoBasics);
}
// =====================================================
// DOM տարրեր և տվյալներից քարտերի կառուցում
// (օգտագործում է վերևի items զանգվածը)
// =====================================================

// 1. Տարրերի որոնում և փոփոխում
const cardsList = document.querySelector(".cards");          // քարտերի ծնող
const pageTitle = document.querySelector("h1");              // վերնագիր
const navLinks = document.querySelectorAll(".main-nav a");   // նավիգացիայի հղումներ

function updatePage() {
  if (pageTitle) {
    pageTitle.textContent = "Երաժշտական դասեր";               // textContent-ի փոփոխում
  }
  navLinks.forEach(function (link) {
    link.setAttribute("title", "Անցնել՝ " + link.textContent); // հատկանիշի փոփոխում
  });
  console.log("Նավիգացիայի հղումներ:", navLinks.length);
}

// 2. Մեկ քարտի կառուցում (մեկ օբյեկտ = մեկ քարտ)
function createCard(item) {
  const card = document.createElement("article");
  card.classList.add("card", "lesson-card");
  card.dataset.id = item.id;                                 // data-id = օբյեկտի id

  // Ընտրված քարտը մնում է ընդգծված զտելուց/որոնելուց հետո
  if (item.id === selectedId) {
    card.classList.add("selected");
  }

  if (item.isNew) {
    const badge = document.createElement("span");
    badge.classList.add("badge");
    badge.textContent = "♪ Նոր դաս";                         // թեմատիկ նշան
    card.append(badge);
  }

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.alt;

  const title = document.createElement("h3");
  title.textContent = item.title;

  const desc = document.createElement("p");
  desc.classList.add("card-desc");
  desc.textContent = item.description;

  const meta = document.createElement("div");                // տվյալների շարք
  meta.classList.add("card-meta");
  [item.category, item.value + " րոպե"].forEach(function (text) {
    const span = document.createElement("span");
    span.textContent = text;
    meta.append(span);
  });

  const actions = document.createElement("div");
  actions.classList.add("card-actions");
  const link = document.createElement("a");
  link.classList.add("card-link");
  link.href = "register.html?lesson=" + item.id;             // գործող հղում
  link.textContent = "Գրանցվել";

  // Ընտրելու կոճակ (type="button", data-action և data-id)
  const selectBtn = document.createElement("button");
  selectBtn.type = "button";
  selectBtn.classList.add("card-link", "card-select");
  selectBtn.dataset.action = "select";
  selectBtn.dataset.id = item.id;
  selectBtn.textContent = "Ընտրել";

  actions.append(link, selectBtn);

  card.append(img, title, desc, meta, actions);
  return card;
}

// 3. Ցուցադրում. նախ մաքրվում է հին ցուցակը
function renderCards(list) {
  cardsList.replaceChildren();

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.classList.add("empty-message");
    empty.textContent = "Դասեր չեն գտնվել։";
    cardsList.append(empty);
    return;
  }

  list.forEach(function (item) {
    cardsList.append(createCard(item));
  });
}

// 4. Ընտրված քարտի ընդգծում (classList add / remove / toggle)
function selectCard(card) {
  const wasSelected = card.classList.contains("selected");
  cardsList.querySelectorAll(".card.selected").forEach(function (c) {
    c.classList.remove("selected");                          // հին ընտրության հեռացում
  });
  if (!wasSelected) {
    card.classList.add("selected");                          // նորը ընդգծել
  }
}

// Մեկ click մշակիչ ընդհանուր ծնողի վրա (event delegation)
cardsList.addEventListener("click", function (event) {
  const btn = event.target.closest('button[data-action="select"]');
  if (!btn || !cardsList.contains(btn)) return;              // «Գրանցվել» հղումը չի շոշափվում

  const item = items.find(function (i) {
    return i.id === Number(btn.dataset.id);
  });
  if (!item) return;

  const card = btn.closest(".card");
  selectCard(card);
  selectedId = card.classList.contains("selected") ? item.id : null;
  selectedText.textContent = selectedId === null
    ? "Դաս դեռ ընտրված չէ։"
    : "Ընտրված դաս՝ " + item.title;
});

function toggleCardById(id) {                                // toggle-ի ցուցադրում
  const card = cardsList.querySelector('.card[data-id="' + id + '"]');
  if (card) card.classList.toggle("selected");
}

// 5. DOM-ի փորձեր
function demoDom() {
  const testItem = { id: 100, title: "Փորձնական քարտ", image: items[0].image,
    alt: "Փորձնական քարտ", description: "Ժամանակավոր քարտ DOM-ի փորձերի համար։",
    category: "Թեստ", value: 0, isNew: false };

  const original = createCard(testItem);
  original.id = "demo-card";
  original.dataset.demo = "yes";
  cardsList.append(original);                                // append
  console.log("append-ից հետո քարտեր:", cardsList.children.length);

  const clone = original.cloneNode(true);                    // cloneNode(true)
  clone.removeAttribute("id");                               // HTML id-ն չի կրկնվում
  clone.dataset.id = "101";
  clone.querySelector("h3").textContent = "Կլոն";
  original.replaceWith(clone);                               // replaceWith
  console.log("replaceWith-ից հետո, demo-card կա՞:",
              document.querySelector("#demo-card") !== null);

  cardsList.querySelectorAll("[data-demo]").forEach(function (el) {
    el.remove();                                             // remove
  });
  console.log("remove-ից հետո քարտեր:", cardsList.children.length);
}

// =====================================================
// Որոնում (input) և զտում ըստ գործիքի (change)
// Երկուսը միասին՝ միշտ սկզբնական items-ի վրա
// =====================================================
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const selectedText = document.getElementById("selected");
let selectedId = null;

function selectItems(list, query, category) {
  const term = query.trim().toLowerCase();
  return list.filter(function (item) {
    return item.title.toLowerCase().includes(term) &&
           (!category || item.category === category);
  });
}

function updateList() {
  renderCards(selectItems(items, searchInput.value, categorySelect.value));
}

// Կատեգորիաների ցանկը լրացվում է items-ից
[...new Set(items.map(function (i) { return i.category; }))].forEach(function (cat) {
  const opt = document.createElement("option");
  opt.value = cat;
  opt.textContent = cat;
  categorySelect.append(opt);
});

searchInput.addEventListener("input", updateList);
categorySelect.addEventListener("change", updateList);

// 6. Գործարկում և ստուգումներ
function runDomTests() {
  updatePage();
  renderCards(items);
  demoDom();
  renderCards(items);                                        // վերականգնում
  renderCards(items);                                        // կրկնակի կանչ
  console.log("Կրկնակի ցուցադրումից հետո քարտեր:", cardsList.children.length,
              "| items:", items.length);

  renderCards([]);                                           // դատարկ զանգված
  console.log("Դատարկ զանգվածի հաղորդագրություն:",
              cardsList.querySelector(".empty-message").textContent);

  renderCards(items);                                        // վերջնական վիճակ
  console.log("Վերջնական քարտեր:", cardsList.children.length);
}

if (cardsList) {
  runDomTests();
}
const STORAGE_KEY = "web-lab-9-tasks";
const FILTER_STORAGE_KEY = "web-lab-9-tasks-filter";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskMessage = document.querySelector("#task-message");
const taskList = document.querySelector("#task-list");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let activeFilter = "all";

function showMessage(text, isInfo = false) {
  if (!taskMessage) return;
  taskMessage.textContent = text;
  taskMessage.classList.toggle("is-info", isInfo);
}

function isValidTaskItem(item) {
  return (
    typeof item === "object" &&
    item !== null &&
    (typeof item.id === "number" || typeof item.id === "string") &&
    typeof item.text === "string" &&
    typeof item.completed === "boolean"
  );
}

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    showMessage("Պահպանված անելիքներ չեն գտնվել։ Սկսում ենք դատարկ ցուցակից։", true);
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isValidTaskItem)) {
      showMessage("Պահոցի տվյալները վնասված են։ Սկսում ենք դատարկ ցուցակից։", true);
      return [];
    }
    showMessage("", false);
    return parsed.map((item) => ({
      id: item.id,
      text: item.text,
      completed: item.completed
    }));
  } catch (error) {
    console.warn("JSON.parse սխալ localStorage-ից կարդալիս:", error);
    showMessage("Պահոցի տվյալները վնասված են։ Սկսում ենք դատարկ ցուցակից։", true);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadFilter() {
  const savedFilter = sessionStorage.getItem(FILTER_STORAGE_KEY);
  return savedFilter === "completed" ? "completed" : "all";
}

function saveFilter(filterValue) {
  activeFilter = filterValue === "completed" ? "completed" : "all";
  sessionStorage.setItem(FILTER_STORAGE_KEY, activeFilter);
  updateFilterButtons();
}

function updateFilterButtons() {
  for (const btn of filterButtons) {
    const isSelected = btn.dataset.filter === activeFilter;
    btn.classList.toggle("is-active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  }
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = String(task.id);

  const label = document.createElement("label");
  label.className = "task-toggle-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Նշել «${task.text}» որպես ավարտված`);

  const span = document.createElement("span");
  span.className = "task-text";
  if (task.completed) {
    span.classList.add("is-completed");
  }
  span.textContent = task.text;

  label.append(checkbox, span);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "task-delete-btn";
  deleteBtn.dataset.action = "delete";
  deleteBtn.textContent = "Հեռացնել";
  deleteBtn.setAttribute("aria-label", `Հեռացնել «${task.text}»`);

  li.append(label, deleteBtn);
  return li;
}

function renderTasks() {
  if (!taskList) return;
  taskList.replaceChildren();

  const visibleTasks =
    activeFilter === "completed"
      ? tasks.filter((task) => task.completed)
      : tasks;

  if (visibleTasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "task-empty";
    emptyItem.textContent =
      activeFilter === "completed"
        ? "Ավարտված անելիքներ դեռ չկան։"
        : "Անելիքների ցուցակը դատարկ է (օրինակ՝ «պարապել գործիքով»)։";
    taskList.append(emptyItem);
    return;
  }

  for (const task of visibleTasks) {
    taskList.append(createTaskElement(task));
  }
}

function addTask(rawText) {
  const cleanedText = rawText.trim();
  if (!cleanedText) {
    showMessage("Մուտքագրեք անելիքի տեքստը (դատարկ տեքստ չի թույլատրվում)։", false);
    taskInput?.focus();
    return;
  }

  const newTask = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text: cleanedText,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  showMessage("", false);
  renderTasks();
}

function handleFormSubmit(event) {
  event.preventDefault();
  if (!taskInput) return;
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
}

function handleListClick(event) {
  if (!taskList || !taskList.contains(event.target)) return;

  const itemEl = event.target.closest(".task-item");
  if (!itemEl) return;

  const taskId = itemEl.dataset.id;
  const taskIndex = tasks.findIndex((t) => String(t.id) === taskId);
  if (taskIndex === -1) return;

  const deleteBtn = event.target.closest('[data-action="delete"]');
  if (deleteBtn) {
    tasks.splice(taskIndex, 1);
    saveTasks();
    renderTasks();
    return;
  }

  const checkbox = event.target.closest(".task-checkbox");
  if (checkbox) {
    tasks[taskIndex].completed = checkbox.checked;
    saveTasks();
    renderTasks();
  }
}

function handleFilterClick(event) {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;
  saveFilter(btn.dataset.filter);
  renderTasks();
}

function initTasksApp() {
  activeFilter = loadFilter();
  updateFilterButtons();
  tasks = loadTasks();
  renderTasks();

  taskForm?.addEventListener("submit", handleFormSubmit);
  taskList?.addEventListener("click", handleListClick);

  for (const btn of filterButtons) {
    btn.addEventListener("click", handleFilterClick);
  }
}

initTasksApp();