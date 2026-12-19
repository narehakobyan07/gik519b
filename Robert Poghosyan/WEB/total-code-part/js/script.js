
"use strict";

// =====================================================
// ԿԱՅՔԻ ԱՆՎԱՆՈՒՄԸ ԵՎ ՏԱՐԲԵՐԱԿԸ
// =====================================================

const siteName = "Հայաստան Տուր";
const variant = "N3";

console.log("Կայքի անվանումը:", siteName);
console.log("Տարբերակը:", variant);


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 15․ ՏՎՅԱԼՆԵՐԻ ԲԵՌՆՈՒՄ JSON ՖԱՅԼԻՑ
// =====================================================

// Ուղևորությունների տվյալները սկզբում դատարկ են։
let items = [];

// DOM տարրեր։
const cardsParent = document.querySelector(".tour-cards");
const searchInput = document.querySelector("#tour-search");
const categorySelect = document.querySelector("#tour-category");
const catalogStatus = document.querySelector("#catalog-status");
const selectedTourMessage = document.querySelector("#selected-tour-message");
const bookingTourSelect = document.querySelector("#booking-tour");

// Ընթացիկ որոնման և զտման արժեքները։
let currentQuery = "";
let currentCategory = "";

// JSON ֆայլից տվյալները բեռնելու ֆունկցիա։
async function loadItems() {

    if (!catalogStatus) {
        return;
    }

    catalogStatus.textContent = "Տվյալները բեռնվում են։";
    catalogStatus.className = "catalog-loading";

    // Հեռացնում ենք նախկին սխալի հաղորդագրությունը։
    cardsParent?.replaceChildren();

    try {

        const response = await fetch("../data/items.json");

        // Ստուգում ենք HTTP պատասխանի կարգավիճակը։
        if (!response.ok) {
            throw new Error(`HTTP սխալ՝ ${response.status}`);
        }

        const loadedItems = await response.json();

        // Ստուգում ենք՝ արդյոք ստացված տվյալները զանգված են։
        if (!Array.isArray(loadedItems)) {
            throw new Error("Ստացված տվյալները զանգված չեն։");
        }

        // Ստուգում ենք յուրաքանչյուր օբյեկտի պարտադիր դաշտերը։
        const validItems = loadedItems.every(item =>
            item &&
            Number.isInteger(item.id) &&
            typeof item.title === "string" &&
            typeof item.image === "string" &&
            typeof item.alt === "string" &&
            typeof item.description === "string" &&
            typeof item.price === "string" &&
            typeof item.duration === "string" &&
            typeof item.category === "string" &&
            typeof item.value === "number" &&
            typeof item.isNew === "boolean"
        );

        if (!validItems) {
            throw new Error("JSON ֆայլում կան սխալ կառուցվածքով տվյալներ։");
        }

        // Ստուգում ենք ID-ների եզակիությունը։
        const ids = loadedItems.map(item => item.id);

        if (new Set(ids).size !== ids.length) {
            throw new Error("Ուղևորությունների ID-ները պետք է եզակի լինեն։");
        }

        // Պահպանում ենք ստացված տվյալները հիմնական զանգվածում։
        items = loadedItems;

        // Ստեղծում ենք ուղղությունների ցանկը։
        populateCategories();

        // Ստեղծում ենք ամրագրման ընտրության ցանկը։
        populateBookingTours();

        // Կիրառում ենք որոնումն ու զտումը։
        applyFilters();

        if (items.length === 0) {
            catalogStatus.textContent = "Ուղևորություններ դեռ չկան։";
            catalogStatus.className = "catalog-empty";
        } else {
            catalogStatus.textContent = "Ուղևորությունները հաջողությամբ բեռնվեցին։";
            catalogStatus.className = "catalog-success";
        }

        // Լաբորատոր 11-ի փորձարկումները կատարում ենք բեռնված տվյալների հիման վրա։
        runLab11Tests();

    } catch (error) {

        console.error("Տվյալների բեռնման սխալ:", error);

        catalogStatus.textContent =
            "Չհաջողվեց բեռնել ուղևորությունները։ " + error.message;

        catalogStatus.className = "catalog-error";

        // Սխալի դեպքում ցուցադրում ենք նորից փորձելու կոճակ։
        const retryButton = document.createElement("button");

        retryButton.type = "button";
        retryButton.textContent = "Նորից փորձել";

        retryButton.addEventListener("click", loadItems);

        catalogStatus.append(" ", retryButton);

        items = [];

        renderCards([]);

    }

}


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 13․ ՈՐՈՆՈՒՄ ԵՎ ԶՏՈՒՄ
// =====================================================

// Ստեղծում ենք ուղղությունների ընտրության ցանկը։
function populateCategories() {

    if (!categorySelect) {
        return;
    }

    const previousCategory = categorySelect.value;

    categorySelect.replaceChildren();

    const defaultOption = document.createElement("option");

    defaultOption.value = "";
    defaultOption.textContent = "Բոլոր ուղղությունները";

    categorySelect.append(defaultOption);

    const categories = [...new Set(items.map(item => item.category))];

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categorySelect.append(option);

    });

    // Պահպանում ենք նախկին ընտրությունը, եթե այն դեռ գոյություն ունի։
    if (categories.includes(previousCategory)) {
        categorySelect.value = previousCategory;
    }

}


// Ստեղծում ենք ամրագրման ձևի ուղևորությունների ցանկը։
function populateBookingTours() {

    if (!bookingTourSelect) {
        return;
    }

    bookingTourSelect.replaceChildren();

    const defaultOption = document.createElement("option");

    defaultOption.value = "";
    defaultOption.textContent = "Ընտրեք ուղևորությունը";

    bookingTourSelect.append(defaultOption);

    items.forEach(item => {

        const option = document.createElement("option");

        option.value = String(item.id);
        option.textContent = item.title;

        bookingTourSelect.append(option);

    });

}


// Միաժամանակ կիրառում ենք որոնումն ու ուղղության զտումը։
function selectItems(tourItems, query, category) {

    const term = query.trim().toLowerCase();

    return tourItems.filter(item =>

        item.title.toLowerCase().includes(term) &&
        (!category || item.category === category)

    );

}


// Թարմացնում ենք քարտերը՝ երկու պայմաններն էլ հաշվի առնելով։
function applyFilters() {

    const filteredItems = selectItems(
        items,
        currentQuery,
        currentCategory
    );

    renderCards(filteredItems);

}


// input իրադարձությամբ թարմացնում ենք որոնումը։
if (searchInput) {

    searchInput.addEventListener("input", event => {

        currentQuery = event.target.value;

        applyFilters();

    });

}


// change իրադարձությամբ թարմացնում ենք ուղղության զտումը։
if (categorySelect) {

    categorySelect.addEventListener("change", event => {

        currentCategory = event.target.value;

        applyFilters();

    });

}


// =====================================================
// ՔԱՐՏԵՐԻ ՍՏԵՂԾՈՒՄ
// =====================================================

function renderCards(tourItems) {

    if (!cardsParent) {
        return;
    }

    cardsParent.replaceChildren();

    if (tourItems.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "Այս պահին համապատասխան ուղևորություններ չկան։";

        cardsParent.append(emptyMessage);

        return;
    }

    tourItems.forEach(item => {

        const card = document.createElement("article");

        card.classList.add("tour-card");
        card.dataset.id = String(item.id);

        if (item.isNew || item.badge) {

            const badge = document.createElement("span");

            badge.className = "tour-badge";
            badge.textContent = item.badge || "Նոր ուղևորություն";

            card.append(badge);

        }

        const image = document.createElement("img");

        image.src = item.image;
        image.alt = item.alt;

        card.append(image);

        const heading = document.createElement("h3");

        heading.textContent = item.title;

        card.append(heading);

        const description = document.createElement("p");

        description.className = "tour-description";
        description.textContent = item.description;

        card.append(description);

        const meta = document.createElement("div");

        meta.className = "tour-meta";

        const price = document.createElement("span");

        price.className = "tour-price";
        price.textContent = item.price;

        const duration = document.createElement("span");

        duration.className = "tour-duration";
        duration.textContent = item.duration;

        meta.append(price, duration);

        card.append(meta);

        const category = document.createElement("p");

        category.className = "tour-category";
        category.textContent = "Ուղղություն՝ " + item.category;

        card.append(category);

        // Նախորդ մանրամասն ամրագրման հղումը շարունակում է գործել։
        const detailsLink = document.createElement("a");

        detailsLink.className = "tour-link";
        detailsLink.href = "#booking";
        detailsLink.textContent = "Ամրագրել";

        card.append(detailsLink);

        // Լաբորատոր 13․ քարտի ընտրության առանձին կոճակ։
        const selectButton = document.createElement("button");

        selectButton.type = "button";
        selectButton.dataset.action = "select";
        selectButton.dataset.id = String(item.id);
        selectButton.textContent = "Ընտրել ուղևորությունը";

        card.append(selectButton);

        cardsParent.append(card);

    });

}


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 13․ ՄԵԿ ԸՆԴՀԱՆՈՒՐ CLICK ՄՇԱԿԻՉ
// =====================================================

if (cardsParent) {

    cardsParent.addEventListener("click", event => {

        // Ստուգում ենք՝ սեղմված տարրը կոճա՞կ է։
        const button = event.target.closest(
            'button[data-action="select"]'
        );

        // Ստուգում ենք՝ կոճակը պատկանո՞ւմ է քարտերի ընդհանուր ծնողին։
        if (!button || !cardsParent.contains(button)) {
            return;
        }

        const selectedId = Number(button.dataset.id);

        // Գտնում ենք համապատասխան ուղևորության օբյեկտը։
        const selectedItem = items.find(item => item.id === selectedId);

        if (!selectedItem) {
            return;
        }

        // Ցուցադրում ենք ընտրված ուղևորության վերնագիրը։
        if (selectedTourMessage) {
            selectedTourMessage.textContent =
                "Ընտրված ուղևորություն՝ " + selectedItem.title;
        }

        // Ընտրված ուղևորությունը փոխանցում ենք ամրագրման ձևին։
        if (bookingTourSelect) {
            bookingTourSelect.value = String(selectedItem.id);
        }

        // Ընդգծում ենք ընտրված քարտը։
        cardsParent.querySelectorAll(".tour-card").forEach(card => {

            card.classList.toggle(
                "is-selected",
                card.dataset.id === String(selectedItem.id)
            );

        });

    });

}


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 13․ EVENT BUBBLING ՓՈՐՁ
// =====================================================

// Ժամանակավորապես դիտարկում ենք target և currentTarget արժեքները։
const routesSection = document.querySelector("#routes");

function bubblingTest(event) {

    console.log("target:", event.target);
    console.log("currentTarget:", event.currentTarget);

}

// Փորձնական մշակիչը ավելացնում և անմիջապես հեռացնում ենք,
// որպեսզի այն չմնա էջի մշտական տրամաբանության մեջ։
if (routesSection) {

    routesSection.addEventListener("click", bubblingTest);

    console.log("Bubbling փորձի համար սեղմեք տարրը և դիտեք Console-ը։");

    routesSection.removeEventListener("click", bubblingTest);

}


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 13․ ՁԵՎԻ ՎԱՎԵՐԱՑՈՒՄ
// =====================================================

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {

    const nameInput = document.querySelector("#first-name");
    const emailInput = document.querySelector("#email");
    const tourInput = document.querySelector("#booking-tour");

    const nameError = document.querySelector("#first-name-error");
    const emailError = document.querySelector("#email-error");
    const tourError = document.querySelector("#booking-tour-error");

    const bookingSuccess = document.querySelector("#booking-success");

    function clearFieldError(input, errorElement) {

        input.removeAttribute("aria-invalid");
        errorElement.textContent = "";

    }

    function showFieldError(input, errorElement, message) {

        input.setAttribute("aria-invalid", "true");
        errorElement.textContent = message;

    }

    // Մուտքի փոփոխության ժամանակ հեռացնում ենք տվյալ դաշտի սխալը։
    nameInput.addEventListener("input", () => {
        clearFieldError(nameInput, nameError);
    });

    emailInput.addEventListener("input", () => {
        clearFieldError(emailInput, emailError);
    });

    tourInput.addEventListener("change", () => {
        clearFieldError(tourInput, tourError);
    });

    bookingForm.addEventListener("reset", () => {

        clearFieldError(nameInput, nameError);
        clearFieldError(emailInput, emailError);
        clearFieldError(tourInput, tourError);

        bookingSuccess.textContent = "";

    });

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        bookingSuccess.textContent = "";

        clearFieldError(nameInput, nameError);
        clearFieldError(emailInput, emailError);
        clearFieldError(tourInput, tourError);

        let firstInvalidField = null;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const selectedTour = tourInput.value;

        if (name.length < 2) {

            showFieldError(
                nameInput,
                nameError,
                "Անունը պետք է պարունակի առնվազն 2 նիշ։"
            );

            firstInvalidField ??= nameInput;

        }

        if (!emailInput.validity.valid || email === "") {

            showFieldError(
                emailInput,
                emailError,
                "Մուտքագրեք վավեր էլեկտրոնային հասցե։"
            );

            firstInvalidField ??= emailInput;

        }

        if (!selectedTour) {

            showFieldError(
                tourInput,
                tourError,
                "Խնդրում ենք ընտրել ուղևորությունը։"
            );

            firstInvalidField ??= tourInput;

        }

        // Առաջին սխալ դաշտը ստանում է focus։
        if (firstInvalidField) {

            firstInvalidField.focus();

            return;

        }

        // Ուսումնական հաստատում․ իրական ուղարկում չի կատարվում։
        const selectedItem = items.find(
            item => String(item.id) === selectedTour
        );

        bookingSuccess.textContent =
            `Շնորհակալություն, ${name} Ձեր հարցումը՝ "${selectedItem.title}" ուղևորության համար, ընդունված է։`;

    });

}


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 14․ LOCALSTORAGE ԵՎ SESSIONSTORAGE
// =====================================================

const TASKS_STORAGE_KEY = "web-lab-N3-tasks";
const TASK_FILTER_KEY = "web-lab-N3-task-filter";

let tasks = [];

let currentTaskFilter = "all";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskFilter = document.querySelector("#task-filter");
const taskMessage = document.querySelector("#task-message");


// Ստուգում ենք պահված առաջադրանքների կառուցվածքը։
function isValidTaskArray(data) {

    return Array.isArray(data) && data.every(task =>

        task &&
        (typeof task.id === "string" || typeof task.id === "number") &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean"

    );

}


// Էջը բացելիս վերականգնում ենք առաջադրանքները։
function loadTasks() {

    try {

        const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);

        if (savedTasks === null) {

            tasks = [];

            if (taskMessage) {
                taskMessage.textContent = "Պահպանված առաջադրանքներ չկան։";
            }

            return;

        }

        const parsedTasks = JSON.parse(savedTasks);

        if (!isValidTaskArray(parsedTasks)) {
            throw new Error("Առաջադրանքների տվյալների կառուցվածքը սխալ է։");
        }

        tasks = parsedTasks;

    } catch (error) {

        console.error("Առաջադրանքների վերականգնման սխալ:", error);

        tasks = [];

        if (taskMessage) {
            taskMessage.textContent =
                "Պահված տվյալները վնասված են։ Սկսում ենք դատարկ ցուցակից։";
        }

    }

}


// Պահպանում ենք միայն առաջադրանքների զանգվածը։
function saveTasks() {

    try {

        localStorage.setItem(
            TASKS_STORAGE_KEY,
            JSON.stringify(tasks)
        );

    } catch (error) {

        console.error("Պահպանման սխալ:", error);

        if (taskMessage) {
            taskMessage.textContent = "Չհաջողվեց պահպանել առաջադրանքները։";
        }

    }

}


// Վերականգնում ենք ցուցակի ընտրված ֆիլտրը։
function loadTaskFilter() {

    try {

        const savedFilter = sessionStorage.getItem(TASK_FILTER_KEY);

        if (savedFilter === "all" || savedFilter === "completed") {
            currentTaskFilter = savedFilter;
        }

    } catch (error) {

        console.error("Ֆիլտրի վերականգնման սխալ:", error);

        currentTaskFilter = "all";

    }

}


// Պահպանում ենք միայն ցուցադրման ֆիլտրը sessionStorage-ում։
function saveTaskFilter() {

    try {

        sessionStorage.setItem(
            TASK_FILTER_KEY,
            currentTaskFilter
        );

    } catch (error) {

        console.error("Ֆիլտրի պահպանման սխալ:", error);

    }

}


// Ցուցադրում ենք առաջադրանքները։
function renderTasks() {

    if (!taskList) {
        return;
    }

    taskList.replaceChildren();

    const visibleTasks = currentTaskFilter === "completed"
        ? tasks.filter(task => task.completed)
        : tasks;

    if (visibleTasks.length === 0) {

        const emptyItem = document.createElement("li");

        emptyItem.textContent = currentTaskFilter === "completed"
            ? "Ավարտված առաջադրանքներ չկան։"
            : "Առաջադրանքների ցուցակը դատարկ է։";

        taskList.append(emptyItem);

        return;

    }

    visibleTasks.forEach(task => {

        const listItem = document.createElement("li");

        listItem.className = "task-item";

        if (task.completed) {
            listItem.classList.add("task-completed");
        }

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.action = "toggle";
        checkbox.dataset.id = String(task.id);

        checkbox.setAttribute(
            "aria-label",
            "Փոխել առաջադրանքի ավարտված վիճակը"
        );

        const taskText = document.createElement("span");

        taskText.textContent = task.text;

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Հեռացնել";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = String(task.id);

        listItem.append(checkbox, taskText, deleteButton);

        taskList.append(listItem);

    });

}


// Ավելացնում ենք նոր առաջադրանք։
if (taskForm) {

    taskForm.addEventListener("submit", event => {

        event.preventDefault();

        const text = taskInput.value.trim();

        if (text.length === 0) {

            taskMessage.textContent =
                "Խնդրում ենք մուտքագրել առաջադրանքի անվանումը։";

            taskInput.focus();

            return;

        }

        const newTask = {
            id: crypto.randomUUID(),
            text: text,
            completed: false
        };

        tasks.push(newTask);

        saveTasks();

        renderTasks();

        taskForm.reset();

        taskMessage.textContent = "Առաջադրանքը հաջողությամբ ավելացվեց։";

        taskInput.focus();

    });

}


// Մեկ ընդհանուր մշակիչով կառավարում ենք ավարտումն ու հեռացումը։
if (taskList) {

    taskList.addEventListener("click", event => {

        const actionElement = event.target.closest("[data-action]");

        if (!actionElement || !taskList.contains(actionElement)) {
            return;
        }

        const taskId = actionElement.dataset.id;

        if (actionElement.dataset.action === "delete") {

            tasks = tasks.filter(
                task => String(task.id) !== taskId
            );

        }

        if (actionElement.dataset.action === "toggle") {

            const task = tasks.find(
                item => String(item.id) === taskId
            );

            if (task) {
                task.completed = actionElement.checked;
            }

        }

        saveTasks();

        renderTasks();

    });

}


// Ֆիլտրի փոփոխություն։
if (taskFilter) {

    taskFilter.addEventListener("change", event => {

        currentTaskFilter = event.target.value;

        saveTaskFilter();

        renderTasks();

    });

}


// Վերականգնում ենք պահված տվյալները մինչև առաջին ցուցադրումը։
loadTasks();

loadTaskFilter();

if (taskFilter) {
    taskFilter.value = currentTaskFilter;
}

renderTasks();


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 10․ PROMPT ԵՎ ՀԱՇՎԱՐԿՆԵՐ
// =====================================================

function demoBasics() {

    const userInput = prompt(
        "Մուտքագրեք տուրի տևողության շեմը օրերով:"
    );

    if (userInput === null) {
        console.log("Օգտվողը չեղարկել է մուտքագրումը։");
        return;
    }

    if (userInput.trim() === "") {
        console.log("Սխալ․ մուտքագրված արժեքը դատարկ է։");
        return;
    }

    const threshold = Number(userInput);

    if (!Number.isFinite(threshold) || threshold < 0) {
        console.log("Մուտքագրեք վավեր ոչ բացասական թիվ։");
        return;
    }

    const tourDurations = items.map(item => item.value);

    let sum = 0;
    let maxDuration = tourDurations[0];
    let countAboveThreshold = 0;

    for (let i = 0; i < tourDurations.length; i++) {

        const duration = tourDurations[i];

        sum += duration;

        if (duration > maxDuration) {
            maxDuration = duration;
        }

        if (duration > threshold) {
            countAboveThreshold++;
        }

        console.log("Տուր", i + 1, "—", duration, "օր");

    }

    console.log("Տուրերի ընդհանուր քանակը:", tourDurations.length);
    console.log("Տևողությունների գումարը:", sum);
    console.log("Առավելագույն տևողությունը:", maxDuration);
    console.log("Շեմից մեծ տուրերի քանակը:", countAboveThreshold);

}


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 11․ MAP, FILTER, FIND ԵՎ JSON
// =====================================================

function calculateTotalValue(tourItems) {

    let total = 0;

    for (const item of tourItems) {
        total += item.value;
    }

    return total;

}


const calculateAverageValue = tourItems => {

    if (tourItems.length === 0) {
        return 0;
    }

    return calculateTotalValue(tourItems) / tourItems.length;

};


const filterToursByDuration = (tourItems, threshold) => {

    return tourItems.filter(item => item.value > threshold);

};


const findTourById = (tourItems, id) => {

    return tourItems.find(item => item.id === id);

};


// Փորձարկումները կատարվում են միայն JSON տվյալները բեռնելուց հետո։
function runLab11Tests() {

    console.log("========== ԼԱԲՈՐԱՏՈՐ 11 ==========");

    console.log("Տուրերի քանակը:", items.length);

    console.log(
        "Տևողությունների գումարը:",
        calculateTotalValue(items)
    );

    console.log(
        "Միջին տևողությունը:",
        calculateAverageValue(items)
    );

    console.log(
        "Մեկ օրից ավելի տևողությամբ տուրերը:",
        filterToursByDuration(items, 1)
    );

    console.log(
        "ID 1-ով ուղևորությունը:",
        findTourById(items, 1)
    );

    console.log(
        "Բացակայող ID:",
        findTourById(items, 100)
    );

    const jsonText = JSON.stringify(items);

    const restoredItems = JSON.parse(jsonText);

    console.log("JSON վերականգնում:", restoredItems);

    console.log("==================================");

}


// =====================================================
// ԼԱԲՈՐԱՏՈՐ 12․ DOM ՓՈՐՁԱՐԿՈՒՄՆԵՐ
// =====================================================

const pageHeading = document.querySelector("#routes h2");
const navLinks = document.querySelectorAll(".nav-links a");

if (pageHeading) {

    pageHeading.textContent =
        "Բացահայտեք Հայաստանի զբոսաշրջային երթուղիները";

    pageHeading.setAttribute("data-dom-lab", "12");

}

navLinks.forEach((link, index) => {

    link.setAttribute("data-nav-index", String(index + 1));

});

function demoDom() {

    if (!cardsParent) {
        return;
    }

    const testCard = document.createElement("article");

    testCard.className = "tour-card dom-test-card";
    testCard.textContent = "Փորձնական DOM քարտ";

    cardsParent.append(testCard);

    const clonedCard = testCard.cloneNode(true);

    testCard.replaceWith(clonedCard);

    clonedCard.remove();

    applyFilters();

}


// =====================================================
// PROMPT-Ի ԿԱՆՉԸ ԿՈՃԱԿԻ ՄԻՋՈՑՈՎ
// =====================================================

const basicsButton = document.querySelector("#run-basics-demo");

if (basicsButton) {

    basicsButton.addEventListener("click", demoBasics);

}


// =====================================================
// ՍԿՍՆԱԿԱՆ JSON ԲԵՌՆՈՒՄ
// =====================================================

// Էջի բացման ժամանակ բեռնում ենք ուղևորությունները։
loadItems();
