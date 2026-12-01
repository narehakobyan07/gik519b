// 1. Կայքի անունը և տարբերակի համարը
const siteName = "Թանգարան";
const variantNumber = 6;

console.log(`Կայք՝ ${siteName} | Տարբերակ՝ №${variantNumber}`);

// 2. Ցուցադրությունների կատալոգի ելակետային զանգվածը (կթարմացվի data/items.json-ից)
let items = [
    {
        id: 101,
        title: "Հնագիտական գանձեր",
        description: "Բրոնզեդարյան և ուրարտական եզակի գտածոների մշտական ցուցադրություն։",
        image: "images/exhibit-1.jpg",
        alt: "Հնագիտական ցուցադրության նմուշներ",
        category: "Հնագիտություն",
        value: 45,
        isNew: true
    },
    {
        id: 102,
        title: "Հայկական մանրանկարչություն",
        description: "Միջնադարյան ձեռագրերի և մանրանկարների հավաքածու։",
        image: "images/exhibit-2.jpg",
        alt: "Հայկական մանրանկարչության էջ",
        category: "Արվեստ",
        value: 60,
        isNew: false
    },
    {
        id: 103,
        title: "Գորգագործության սրահ",
        description: "Ավանդական հայկական գորգերի զարդանախշերն ու պատմությունը։",
        image: "images/exhibit-3.jpg",
        alt: "Գորգագործության սրահի ցուցանմուշ",
        category: "Ժողովրդական արվեստ",
        value: 30,
        isNew: true
    },
    {
        id: 104,
        title: "Քանդակագործության պարտեզ",
        description: "Բացօթյա և սրահային քանդակների ժամանակակից ու դասական նմուշներ։",
        image: "images/exhibit-4.jpg",
        alt: "Քանդակագործության ցուցադրություն",
        category: "Քանդակագործություն",
        value: 90,
        isNew: false
    },
    {
        id: 105,
        title: "Հին դրամների հավաքածու",
        description: "Տարբեր դարաշրջանների մետաղադրամներ և դրամական նշաններ։",
        image: "images/exhibit-5.jpg",
        alt: "Հին մետաղադրամների հավաքածու",
        category: "Դրամագիտություն",
        value: 45,
        isNew: false
    },
    {
        id: 106,
        title: "Թվային արխիվ և ինտերակտիվ սրահ",
        description: "Ժամանակակից մուլտիմեդիա ցուցադրություն թանգարանի պատմության մասին։",
        image: "images/exhibit-6.jpg",
        alt: "Ինտերակտիվ ցուցադրության սրահ",
        category: "Ժամանակակից մեդիա",
        value: 75,
        isNew: true
    }
];

// 3. Լաբորատոր 11-ի ֆունկցիաները (sumValues, averageValue, map, filter, find, JSON)
function sumValues(list) {
    if (!Array.isArray(list) || list.length === 0) {
        return 0;
    }

    let total = 0;
    for (const item of list) {
        total += item.value;
    }
    return total;
}

const averageValue = (list) => {
    if (!Array.isArray(list) || list.length === 0) {
        return 0;
    }
    return sumValues(list) / list.length;
};

console.log("Տևողությունների գումարը (րոպե):", sumValues(items));
console.log("Միջին տևողությունը (րոպե):", averageValue(items));
console.log("Դատարկ զանգվածի գումարն ու միջինը:", sumValues([]), averageValue([]));

const titles = items.map((item) => item.title);
const durationThreshold = 50;
const longExhibitions = items.filter((item) => item.value > durationThreshold);

console.log("Բոլոր ցուցադրությունների վերնագրերը (map):", titles);
console.log(`Տևողությամբ ${durationThreshold} րոպեից մեծ ցուցադրությունները (filter):`, longExhibitions);

const foundItem = items.find((item) => item.id === 103);
const missingItem = items.find((item) => item.id === 999);

console.log("Գտնված օբյեկտը (id = 103):", foundItem);
if (foundItem) {
    console.log(`Վերնագիր՝ ${foundItem.title}, Տեսակ՝ ${foundItem.category}, Տևողություն՝ ${foundItem.value} րոպե`);
}

console.log("Չգտնված օբյեկտը (id = 999):", missingItem);
if (!missingItem) {
    console.log("id = 999 ցուցադրությունը չի գտնվել (undefined)։");
}

const jsonString = JSON.stringify(items);
const parsedItems = JSON.parse(jsonString);

console.log("JSON տող:", jsonString, "| Տիպը:", typeof jsonString);
console.log("Վերականգնված զանգված:", parsedItems, "| Արդյո՞ք զանգված է:", Array.isArray(parsedItems));

if (parsedItems.length > 0) {
    const sample = parsedItems[0];
    console.log("Առաջին տարրի դաշտերի արժեքներն ու տիպերը վերականգնելուց հետո:", {
        id: `${sample.id} (${typeof sample.id})`,
        title: `${sample.title} (${typeof sample.title})`,
        category: `${sample.category} (${typeof sample.category})`,
        value: `${sample.value} (${typeof sample.value})`,
        isNew: `${sample.isNew} (${typeof sample.isNew})`
    });
}

// 4. Լաբորատոր 12 — DOM տարրերի որոնում և վերնագրի/հղման թարմացում
const pageHeading = document.querySelector(".page-content h1") || document.querySelector("h1");
const cardsContainer = document.querySelector(".cards") || document.querySelector(".grid");
const navLinks = document.querySelectorAll("header nav a");

if (pageHeading) {
    pageHeading.textContent = "Ցուցադրություններ";
    pageHeading.setAttribute("data-catalog", "exhibitions");
}

if (navLinks.length > 0) {
    navLinks[0].setAttribute("data-nav-item", "primary");
    console.log(`Նավիգացիայի հղումների քանակը՝ ${navLinks.length}`);
}

let selectedExhibitId = null;
let searchInputEl = null;
let categorySelectEl = null;
let selectionBannerEl = null;
let statusBoxEl = null;
let statusMessageEl = null;
let retryButtonEl = null;

// 5. Մեկ ցուցադրության քարտի կառուցում (createElement + textContent)
function createExhibitCard(item) {
    const article = document.createElement("article");
    article.className = "card";
    article.dataset.id = String(item.id);

    if (String(item.id) === String(selectedExhibitId)) {
        article.classList.add("selected-card");
    }

    if (item.isNew) {
        const badge = document.createElement("span");
        badge.className = "card-badge";
        badge.textContent = "Նոր";
        article.append(badge);
    }

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.alt;
    article.append(img);

    const titleEl = document.createElement("h3");
    titleEl.textContent = item.title;
    article.append(titleEl);

    const descEl = document.createElement("p");
    descEl.className = "card-description";
    descEl.textContent = item.description;
    article.append(descEl);

    const metaEl = document.createElement("div");
    metaEl.className = "card-meta";

    const categorySpan = document.createElement("span");
    categorySpan.textContent = `Տեսակ՝ ${item.category}`;

    const durationSpan = document.createElement("span");
    durationSpan.textContent = `Տևողություն՝ ${item.value} րոպե`;

    metaEl.append(categorySpan, durationSpan);
    article.append(metaEl);

    const actionsEl = document.createElement("div");
    actionsEl.className = "card-actions";
    actionsEl.style.display = "flex";
    actionsEl.style.gap = "10px";
    actionsEl.style.flexWrap = "wrap";
    actionsEl.style.alignItems = "center";

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.className = "btn";
    selectBtn.dataset.action = "select";
    selectBtn.dataset.id = String(item.id);
    selectBtn.textContent = "Ընտրել";

    const actionLink = document.createElement("a");
    actionLink.className = "btn btn-secondary";
    actionLink.style.marginTop = "0";
    actionLink.href = `#exhibit-${item.id}`;
    actionLink.textContent = "Մանրամասն";

    actionsEl.append(selectBtn, actionLink);
    article.append(actionsEl);

    return article;
}

// 6. Քարտերի ցուցադրում (մաքրում է ծնողը, կանխում կրկնօրինակները)
function renderCards(list) {
    if (!cardsContainer) {
        console.warn("Քարտերի ծնող տարրը (.cards կամ .grid) չի գտնվել այս էջում։");
        return;
    }

    cardsContainer.replaceChildren();

    if (!Array.isArray(list) || list.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "empty-message";
        emptyMsg.textContent = "Ցուցադրություններ չեն գտնվել։";
        cardsContainer.append(emptyMsg);
        console.log("Դատարկ զանգված․ ցուցադրվել է համապատասխան հաղորդագրությունը։");
        return;
    }

    for (const item of list) {
        const card = createExhibitCard(item);
        cardsContainer.append(card);
    }

    const renderedTitles = cardsContainer.querySelectorAll(".card h3");
    console.log(`Ցուցադրված քարտերի քանակը՝ ${renderedTitles.length} (զանգվածի երկարությունը՝ ${list.length})`);
}

// 7. Լաբորատոր 13 — Համակցված որոնում և զտում
function selectItems(sourceItems, query, category) {
    const term = (query || "").trim().toLowerCase();
    return sourceItems.filter((item) => {
        const matchesTitle = item.title.toLowerCase().includes(term);
        const matchesCategory = !category || item.category === category;
        return matchesTitle && matchesCategory;
    });
}

function populateCategoryOptions(sourceItems) {
    if (!categorySelectEl) {
        return;
    }
    const previousSelection = categorySelectEl.value;
    categorySelectEl.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "";
    allOption.textContent = "Բոլոր տեսակները";
    categorySelectEl.append(allOption);

    const uniqueCategories = [...new Set(sourceItems.map((item) => item.category).filter(Boolean))];
    for (const cat of uniqueCategories) {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = cat;
        categorySelectEl.append(opt);
    }

    if (previousSelection && uniqueCategories.includes(previousSelection)) {
        categorySelectEl.value = previousSelection;
    } else {
        categorySelectEl.value = "";
    }
}

function syncRegistrationSelectOptions(sourceItems) {
    const formSelect = document.querySelector("form[data-registration-form='true'] select, form:not(#museum-task-form) select");
    if (!formSelect) {
        return;
    }
    const prev = formSelect.value;
    formSelect.replaceChildren();

    const placeholderOpt = document.createElement("option");
    placeholderOpt.value = "";
    placeholderOpt.textContent = "Ընտրեք ցուցադրությունը...";
    formSelect.append(placeholderOpt);

    for (const item of sourceItems) {
        const opt = document.createElement("option");
        opt.value = item.title;
        opt.textContent = item.title;
        formSelect.append(opt);
    }

    if (prev && sourceItems.some((item) => item.title === prev)) {
        formSelect.value = prev;
    }
}

function applySearchAndFilter() {
    const currentQuery = searchInputEl ? searchInputEl.value : "";
    const currentCategory = categorySelectEl ? categorySelectEl.value : "";
    const filtered = selectItems(items, currentQuery, currentCategory);
    renderCards(filtered);
}

function setupFilterControls() {
    if (!cardsContainer || !cardsContainer.parentElement) {
        return;
    }

    const controlsWrapper = document.createElement("div");
    controlsWrapper.className = "filter-controls";
    controlsWrapper.style.display = "flex";
    controlsWrapper.style.flexWrap = "wrap";
    controlsWrapper.style.gap = "16px";
    controlsWrapper.style.alignItems = "flex-end";
    controlsWrapper.style.marginTop = "20px";
    controlsWrapper.style.padding = "16px";
    controlsWrapper.style.background = "#ffffff";
    controlsWrapper.style.borderRadius = "8px";
    controlsWrapper.style.border = "1px solid #ddd";

    const searchGroup = document.createElement("div");
    searchGroup.style.flex = "1 1 240px";

    const searchLabel = document.createElement("label");
    searchLabel.htmlFor = "exhibit-search";
    searchLabel.textContent = "Որոնել ցուցադրություն ըստ վերնագրի";
    searchLabel.style.display = "block";
    searchLabel.style.fontWeight = "600";

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.id = "exhibit-search";
    searchInput.placeholder = "Գրեք վերնագիրը...";
    searchInput.style.marginBottom = "0";

    searchGroup.append(searchLabel, searchInput);

    const categoryGroup = document.createElement("div");
    categoryGroup.style.flex = "1 1 220px";

    const categoryLabel = document.createElement("label");
    categoryLabel.htmlFor = "exhibit-category";
    categoryLabel.textContent = "Ցուցադրության տեսակ";
    categoryLabel.style.display = "block";
    categoryLabel.style.fontWeight = "600";

    const categorySelect = document.createElement("select");
    categorySelect.id = "exhibit-category";
    categorySelect.style.marginBottom = "0";

    categoryGroup.append(categoryLabel, categorySelect);
    controlsWrapper.append(searchGroup, categoryGroup);

    statusBoxEl = document.createElement("div");
    statusBoxEl.id = "catalog-status-box";
    statusBoxEl.setAttribute("role", "status");
    statusBoxEl.setAttribute("aria-live", "polite");
    statusBoxEl.style.marginTop = "14px";
    statusBoxEl.style.padding = "12px 16px";
    statusBoxEl.style.borderRadius = "6px";
    statusBoxEl.style.display = "flex";
    statusBoxEl.style.alignItems = "center";
    statusBoxEl.style.justifyContent = "space-between";
    statusBoxEl.style.gap = "12px";
    statusBoxEl.style.flexWrap = "wrap";

    statusMessageEl = document.createElement("span");
    statusMessageEl.style.fontWeight = "600";

    retryButtonEl = document.createElement("button");
    retryButtonEl.type = "button";
    retryButtonEl.className = "btn";
    retryButtonEl.textContent = "Նորից փորձել";
    retryButtonEl.style.display = "none";
    retryButtonEl.style.padding = "8px 16px";
    retryButtonEl.style.fontSize = "0.9rem";

    retryButtonEl.addEventListener("click", () => {
        fetchAndRenderCatalog();
    });

    statusBoxEl.append(statusMessageEl, retryButtonEl);

    selectionBannerEl = document.createElement("p");
    selectionBannerEl.id = "selected-exhibit-banner";
    selectionBannerEl.style.marginTop = "10px";
    selectionBannerEl.style.fontWeight = "600";
    selectionBannerEl.textContent = "Ընտրված ցուցադրություն՝ դեռ ընտրված չէ։";

    cardsContainer.parentElement.insertBefore(controlsWrapper, cardsContainer);
    cardsContainer.parentElement.insertBefore(statusBoxEl, cardsContainer);
    cardsContainer.parentElement.insertBefore(selectionBannerEl, cardsContainer);

    searchInputEl = searchInput;
    categorySelectEl = categorySelect;

    populateCategoryOptions(items);

    searchInput.addEventListener("input", applySearchAndFilter);
    categorySelect.addEventListener("change", applySearchAndFilter);
}

function setCatalogState(stateType, message) {
    if (!statusBoxEl || !statusMessageEl || !retryButtonEl) {
        return;
    }

    statusMessageEl.textContent = message;

    if (stateType === "loading") {
        statusBoxEl.style.background = "#eef4fb";
        statusBoxEl.style.color = "#1b4f72";
        statusBoxEl.style.border = "1px solid #b8d4f0";
        retryButtonEl.style.display = "none";
    } else if (stateType === "error") {
        statusBoxEl.style.background = "#fdecea";
        statusBoxEl.style.color = "#922b21";
        statusBoxEl.style.border = "1px solid #f5b7b1";
        retryButtonEl.style.display = "inline-block";
    } else if (stateType === "empty") {
        statusBoxEl.style.background = "#fef9e7";
        statusBoxEl.style.color = "#7d6608";
        statusBoxEl.style.border = "1px solid #f9e79f";
        retryButtonEl.style.display = "none";
    } else {
        statusBoxEl.style.background = "#eafaf1";
        statusBoxEl.style.color = "#1e8449";
        statusBoxEl.style.border = "1px solid #abebc6";
        retryButtonEl.style.display = "none";
    }
}

function isValidCatalogItem(obj) {
    return (
        obj !== null &&
        typeof obj === "object" &&
        !Array.isArray(obj) &&
        (typeof obj.id === "number" || typeof obj.id === "string") &&
        typeof obj.title === "string" &&
        obj.title.trim().length > 0 &&
        typeof obj.description === "string" &&
        typeof obj.image === "string" &&
        typeof obj.alt === "string" &&
        typeof obj.category === "string" &&
        typeof obj.value === "number" &&
        Number.isFinite(obj.value) &&
        typeof obj.isNew === "boolean"
    );
}

// 8. Լաբորատոր 15 — async loadItems() և ասինխրոն բեռնում JSON-ից
const CATALOG_URL = "data/items.json";

async function loadItems(url = CATALOG_URL) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP սխալ՝ ${response.status} (${response.statusText || "հարցումը ձախողվեց"})`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error("JSON տվյալները զանգվածի տեսքով չեն։");
    }
    const allItemsValid = data.every(isValidCatalogItem);
    if (!allItemsValid) {
        throw new Error("JSON օբյեկտների պարտադիր դաշտերը թերի են կամ սխալ տիպի։");
    }
    return data;
}

async function fetchAndRenderCatalog(url = CATALOG_URL) {
    setCatalogState("loading", "Տվյալները բեռնվում են...");
    if (cardsContainer) {
        cardsContainer.replaceChildren();
    }

    try {
        const loaded = await loadItems(url);
        items = loaded;
        populateCategoryOptions(items);
        syncRegistrationSelectOptions(items);

        if (items.length === 0) {
            setCatalogState("empty", "Ցուցադրությունների ցանկը դատարկ է (0 ցուցադրություն)։");
            renderCards([]);
        } else {
            setCatalogState("success", `Բեռնվեց ${items.length} ցուցադրություն՝ data/items.json ֆայլից։`);
            applySearchAndFilter();
        }
    } catch (error) {
        console.error("Կատալոգի բեռնման սխալ․", error);
        const readableMessage =
            error && error.message
                ? `Չհաջողվեց բեռնել ցուցադրությունները։ Պատճառ՝ ${error.message}`
                : "Չհաջողվեց բեռնել ցուցադրությունները՝ ցանցային կամ տվյալների սխալի պատճառով։";
        setCatalogState("error", readableMessage);
        if (cardsContainer) {
            cardsContainer.replaceChildren();
        }
    } finally {
        console.log("loadItems հարցման փորձն ավարտվեց (finally)։");
    }
}

// 9. Քարտերի ծնողի մեկ click մշակիչ (event delegation + closest + contains)
function updateSelectedVisualState(id) {
    selectedExhibitId = String(id);
    if (!cardsContainer) {
        return;
    }

    const allCards = cardsContainer.querySelectorAll(".card");
    for (const card of allCards) {
        if (card.dataset.id === selectedExhibitId) {
            card.classList.add("selected-card");
        } else {
            card.classList.remove("selected-card");
        }
    }

    const chosen = items.find((item) => String(item.id) === selectedExhibitId);
    if (chosen && selectionBannerEl) {
        selectionBannerEl.textContent = `Ընտրված ցուցադրություն՝ ${chosen.title} (${chosen.category}, ${chosen.value} րոպե)`;
    }

    const formSelect = document.querySelector("form[data-registration-form='true'] select, form:not(#museum-task-form) select");
    if (formSelect && chosen) {
        const matchingOption = [...formSelect.options].find(
            (o) => o.value === chosen.title || o.textContent.trim() === chosen.title
        );
        if (matchingOption) {
            formSelect.value = matchingOption.value;
        }
    }
}

if (cardsContainer) {
    cardsContainer.addEventListener("click", (event) => {
        if (!cardsContainer.contains(event.target)) {
            return;
        }

        const selectButton = event.target.closest('button[data-action="select"]');
        if (!selectButton || !cardsContainer.contains(selectButton)) {
            return;
        }

        const id = selectButton.dataset.id;
        const selectedItem = items.find((item) => String(item.id) === String(id));
        if (!selectedItem) {
            return;
        }

        updateSelectedVisualState(selectedItem.id);
        console.log("Ընտրված ցուցադրության վերնագիրը՝", selectedItem.title, "| id:", selectedItem.id);
    });
}

// 10. Լաբորատոր 13 — Ձևի վավերացում
function setupFormValidation() {
    const form = document.querySelector("form:not(#museum-task-form)");
    if (!form) {
        return;
    }

    form.dataset.registrationForm = "true";
    form.setAttribute("novalidate", "");

    const nameInput =
        form.querySelector('input[name*="name" i], #name, #full-name') ||
        form.querySelector('input[type="text"]');
    const emailInput =
        form.querySelector('input[type="email"]') ||
        form.querySelector('input[name*="email" i]');
    const choiceSelect = form.querySelector("select") || null;

    syncRegistrationSelectOptions(items);

    function ensureErrorElement(field, idSuffix) {
        if (!field) {
            return null;
        }
        const errId = `error-${idSuffix}`;
        let errEl = document.getElementById(errId);
        if (!errEl) {
            errEl = document.createElement("span");
            errEl.id = errId;
            errEl.className = "field-error";
            errEl.style.display = "block";
            errEl.style.color = "#c0392b";
            errEl.style.fontSize = "0.875rem";
            errEl.style.marginTop = "-10px";
            errEl.style.marginBottom = "12px";
            field.insertAdjacentElement("afterend", errEl);
        }
        field.setAttribute("aria-describedby", errId);
        return errEl;
    }

    const nameError = ensureErrorElement(nameInput, "name");
    const emailError = ensureErrorElement(emailInput, "email");
    const choiceError = ensureErrorElement(choiceSelect, "choice");

    let confirmationEl = form.querySelector(".form-confirmation");
    if (!confirmationEl) {
        confirmationEl = document.createElement("div");
        confirmationEl.className = "form-confirmation";
        confirmationEl.style.marginTop = "16px";
        confirmationEl.style.padding = "12px 16px";
        confirmationEl.style.borderRadius = "6px";
        confirmationEl.style.background = "#eafaf1";
        confirmationEl.style.color = "#1e8449";
        confirmationEl.style.fontWeight = "600";
        confirmationEl.style.display = "none";
        form.append(confirmationEl);
    }

    function setFieldValidity(field, errorEl, message) {
        if (!field || !errorEl) {
            return true;
        }
        if (message) {
            errorEl.textContent = message;
            field.setAttribute("aria-invalid", "true");
            field.style.borderColor = "#c0392b";
            return false;
        }
        errorEl.textContent = "";
        field.setAttribute("aria-invalid", "false");
        field.style.borderColor = "#ccc";
        return true;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const invalidFields = [];

        const trimmedName = nameInput ? nameInput.value.trim() : "";
        let nameMsg = "";
        if (!trimmedName) {
            nameMsg = "Խնդրում ենք մուտքագրել անունը։";
        } else if (trimmedName.length < 2) {
            nameMsg = "Անունը պետք է պարունակի առնվազն 2 նիշ։";
        }
        if (!setFieldValidity(nameInput, nameError, nameMsg)) {
            invalidFields.push(nameInput);
        }

        const trimmedEmail = emailInput ? emailInput.value.trim() : "";
        let emailMsg = "";
        if (!trimmedEmail) {
            emailMsg = "Խնդրում ենք մուտքագրել էլ․ փոստի հասցեն։";
        } else if (!emailPattern.test(trimmedEmail)) {
            emailMsg = "Մուտքագրեք վավեր էլ․ փոստի հասցե (օրինակ՝ name@example.com)։";
        }
        if (!setFieldValidity(emailInput, emailError, emailMsg)) {
            invalidFields.push(emailInput);
        }

        const chosenValue = choiceSelect ? choiceSelect.value.trim() : "";
        let choiceMsg = "";
        if (!chosenValue) {
            choiceMsg = "Խնդրում ենք ընտրել ցուցադրությունը։";
        }
        if (!setFieldValidity(choiceSelect, choiceError, choiceMsg)) {
            invalidFields.push(choiceSelect);
        }

        if (invalidFields.length > 0) {
            confirmationEl.style.display = "none";
            confirmationEl.textContent = "";
            invalidFields[0].focus();
            return;
        }

        confirmationEl.textContent = `Հաստատված է (ուսումնական գրանցում)․ ${trimmedName} (${trimmedEmail}) — ընտրված ցուցադրություն՝ «${chosenValue}»։`;
        confirmationEl.style.display = "block";
    });
}

// 11. Լաբորատոր 14 — «Իմ անելիքները», localStorage և sessionStorage
const TASKS_STORAGE_KEY = "web-lab-6-tasks";
const FILTER_STORAGE_KEY = "web-lab-6-tasks-filter";

function isValidTaskObject(obj) {
    return (
        obj !== null &&
        typeof obj === "object" &&
        !Array.isArray(obj) &&
        (typeof obj.id === "number" || typeof obj.id === "string") &&
        typeof obj.text === "string" &&
        obj.text.trim().length > 0 &&
        typeof obj.completed === "boolean"
    );
}

function loadTasksFromStorage() {
    let raw = null;
    try {
        raw = localStorage.getItem(TASKS_STORAGE_KEY);
    } catch (err) {
        console.warn("Չհաջողվեց կարդալ localStorage-ը․", err);
        return { tasks: [], statusMessage: "Բրաուզերի պահոցը հասանելի չէ։ Սկսում ենք դատարկ ցուցակից։" };
    }

    if (raw === null) {
        return { tasks: [], statusMessage: "Պահված անելիքներ դեռ չկան։ Ավելացրեք նոր անելիք (օրինակ՝ «այցելել ցուցադրությունը»)։" };
    }

    try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return { tasks: [], statusMessage: "Պահոցի տվյալները վնասված են (զանգված չէ)։ Սկսում ենք դատարկ ցուցակից։" };
        }

        const allValid = parsed.every(isValidTaskObject);
        if (!allValid) {
            return { tasks: [], statusMessage: "Պահոցի տվյալների դաշտերն անվավեր են։ Սկսում ենք դատարկ ցուցակից։" };
        }

        return { tasks: parsed, statusMessage: "" };
    } catch (parseError) {
        console.warn("JSON.parse սխալ localStorage-ից կարդալիս․", parseError);
        return { tasks: [], statusMessage: "Պահոցի JSON տվյալները վնասված են։ Սկսում ենք դատարկ ցուցակից։" };
    }
}

function saveTasksToStorage(taskList) {
    try {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(taskList));
    } catch (err) {
        console.warn("Չհաջողվեց պահպանել tasks-ը localStorage-ում․", err);
    }
}

function loadFilterFromStorage() {
    try {
        const savedFilter = sessionStorage.getItem(FILTER_STORAGE_KEY);
        if (savedFilter === "completed" || savedFilter === "all") {
            return savedFilter;
        }
    } catch (err) {
        console.warn("Չհաջողվեց կարդալ sessionStorage-ը․", err);
    }
    return "all";
}

function saveFilterToStorage(filterValue) {
    try {
        sessionStorage.setItem(FILTER_STORAGE_KEY, filterValue);
    } catch (err) {
        console.warn("Չհաջողվեց պահպանել ֆիլտրը sessionStorage-ում․", err);
    }
}

function setupTasksSection() {
    const hostParent =
        (cardsContainer && cardsContainer.parentElement) ||
        document.querySelector(".page-content .container") ||
        document.querySelector("main") ||
        document.body;

    const initialLoad = loadTasksFromStorage();
    let tasks = initialLoad.tasks;
    let currentFilter = loadFilterFromStorage();

    const section = document.createElement("section");
    section.id = "my-tasks-section";
    section.style.marginTop = "40px";
    section.style.padding = "24px";
    section.style.background = "#ffffff";
    section.style.borderRadius = "10px";
    section.style.border = "1px solid #ddd";
    section.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.05)";

    const heading = document.createElement("h2");
    heading.className = "section-title";
    heading.textContent = "Իմ անելիքները";
    heading.style.marginBottom = "16px";
    heading.style.color = "var(--main-color)";

    const addForm = document.createElement("form");
    addForm.id = "museum-task-form";
    addForm.style.maxWidth = "100%";
    addForm.style.margin = "0 0 16px 0";
    addForm.style.padding = "0";
    addForm.style.boxShadow = "none";

    const formRow = document.createElement("div");
    formRow.style.display = "flex";
    formRow.style.flexWrap = "wrap";
    formRow.style.gap = "12px";
    formRow.style.alignItems = "flex-end";

    const inputGroup = document.createElement("div");
    inputGroup.style.flex = "1 1 260px";

    const taskLabel = document.createElement("label");
    taskLabel.htmlFor = "museum-task-input";
    taskLabel.textContent = "Նոր անելիք (ցուցադրության հետ կապված)";
    taskLabel.style.display = "block";
    taskLabel.style.fontWeight = "600";

    const taskInput = document.createElement("input");
    taskInput.type = "text";
    taskInput.id = "museum-task-input";
    taskInput.placeholder = "Օրինակ՝ այցելել ցուցադրությունը";
    taskInput.style.marginBottom = "0";

    inputGroup.append(taskLabel, taskInput);

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "btn";
    submitBtn.textContent = "Ավելացնել";

    formRow.append(inputGroup, submitBtn);
    addForm.append(formRow);

    const feedbackEl = document.createElement("p");
    feedbackEl.id = "tasks-feedback";
    feedbackEl.style.minHeight = "22px";
    feedbackEl.style.marginBottom = "14px";
    feedbackEl.style.fontSize = "0.95rem";
    feedbackEl.style.color = initialLoad.statusMessage ? "#666" : "#c0392b";
    feedbackEl.textContent = initialLoad.statusMessage;

    const filterBar = document.createElement("div");
    filterBar.style.display = "flex";
    filterBar.style.gap = "10px";
    filterBar.style.flexWrap = "wrap";
    filterBar.style.marginBottom = "16px";

    const filterAllBtn = document.createElement("button");
    filterAllBtn.type = "button";
    filterAllBtn.className = "btn";
    filterAllBtn.dataset.filter = "all";
    filterAllBtn.textContent = "Բոլորը";

    const filterCompletedBtn = document.createElement("button");
    filterCompletedBtn.type = "button";
    filterCompletedBtn.className = "btn btn-secondary";
    filterCompletedBtn.style.marginTop = "0";
    filterCompletedBtn.dataset.filter = "completed";
    filterCompletedBtn.textContent = "Ավարտվածը";

    filterBar.append(filterAllBtn, filterCompletedBtn);

    const taskListEl = document.createElement("ul");
    taskListEl.id = "museum-tasks-list";
    taskListEl.style.listStyle = "none";
    taskListEl.style.display = "flex";
    taskListEl.style.flexDirection = "column";
    taskListEl.style.gap = "10px";

    section.append(heading, addForm, feedbackEl, filterBar, taskListEl);
    hostParent.append(section);

    function syncFilterButtons() {
        const isCompleted = currentFilter === "completed";
        filterAllBtn.style.opacity = isCompleted ? "0.65" : "1";
        filterCompletedBtn.style.opacity = isCompleted ? "1" : "0.65";
        filterCompletedBtn.style.backgroundColor = isCompleted ? "var(--main-color)" : "transparent";
        filterCompletedBtn.style.color = isCompleted ? "#ffffff" : "var(--main-color)";
    }

    function renderTasks() {
        syncFilterButtons();
        taskListEl.replaceChildren();

        const visibleTasks =
            currentFilter === "completed"
                ? tasks.filter((t) => t.completed)
                : tasks;

        if (visibleTasks.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.style.padding = "12px";
            emptyLi.style.background = "#f9f9f9";
            emptyLi.style.borderRadius = "6px";
            emptyLi.style.color = "#666";
            emptyLi.textContent =
                currentFilter === "completed"
                    ? "Ավարտված անելիքներ դեռ չկան։"
                    : "Անելիքների ցուցակը դատարկ է։";
            taskListEl.append(emptyLi);
            return;
        }

        for (const task of visibleTasks) {
            const li = document.createElement("li");
            li.dataset.taskId = String(task.id);
            li.style.display = "flex";
            li.style.alignItems = "center";
            li.style.justifyContent = "space-between";
            li.style.gap = "12px";
            li.style.padding = "10px 14px";
            li.style.border = "1px solid #e0e0e0";
            li.style.borderRadius = "6px";
            li.style.background = task.completed ? "#f4f9f6" : "#fafafa";

            const leftGroup = document.createElement("label");
            leftGroup.style.display = "flex";
            leftGroup.style.alignItems = "center";
            leftGroup.style.gap = "10px";
            leftGroup.style.cursor = "pointer";
            leftGroup.style.flex = "1";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.dataset.action = "toggle";
            checkbox.dataset.id = String(task.id);
            checkbox.style.width = "auto";
            checkbox.style.margin = "0";

            const textSpan = document.createElement("span");
            textSpan.textContent = task.text;
            textSpan.style.textDecoration = task.completed ? "line-through" : "none";
            textSpan.style.color = task.completed ? "#777" : "#333";

            leftGroup.append(checkbox, textSpan);

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "btn btn-secondary";
            deleteBtn.style.marginTop = "0";
            deleteBtn.style.padding = "6px 12px";
            deleteBtn.style.fontSize = "0.875rem";
            deleteBtn.dataset.action = "delete";
            deleteBtn.dataset.id = String(task.id);
            deleteBtn.textContent = "Հեռացնել";

            li.append(leftGroup, deleteBtn);
            taskListEl.append(li);
        }
    }

    addForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const cleanedText = taskInput.value.trim();

        if (!cleanedText) {
            feedbackEl.style.color = "#c0392b";
            feedbackEl.textContent = "Խնդրում ենք մուտքագրել անելիքի տեքստը (դատարկ տեքստը չի ընդունվում)։";
            taskInput.focus();
            return;
        }

        const newTask = {
            id: `${Date.now()}-${Math.floor(Math.random() * 10000)}`,
            text: cleanedText,
            completed: false
        };

        tasks = [...tasks, newTask];
        saveTasksToStorage(tasks);
        taskInput.value = "";
        feedbackEl.style.color = "#1e8449";
        feedbackEl.textContent = `Ավելացվեց՝ «${newTask.text}»։`;
        renderTasks();
        taskInput.focus();
    });

    filterBar.addEventListener("click", (event) => {
        const filterBtn = event.target.closest("button[data-filter]");
        if (!filterBtn || !filterBar.contains(filterBtn)) {
            return;
        }
        const nextFilter = filterBtn.dataset.filter;
        if (nextFilter === "all" || nextFilter === "completed") {
            currentFilter = nextFilter;
            saveFilterToStorage(currentFilter);
            renderTasks();
        }
    });

    taskListEl.addEventListener("change", (event) => {
        const checkbox = event.target.closest('input[type="checkbox"][data-action="toggle"]');
        if (!checkbox || !taskListEl.contains(checkbox)) {
            return;
        }

        const taskId = checkbox.dataset.id;
        tasks = tasks.map((task) =>
            String(task.id) === String(taskId)
                ? { ...task, completed: checkbox.checked }
                : task
        );
        saveTasksToStorage(tasks);
        feedbackEl.style.color = "#2c3e50";
        feedbackEl.textContent = "Անելիքի կարգավիճակը թարմացվեց և պահպանվեց։";
        renderTasks();
    });

    taskListEl.addEventListener("click", (event) => {
        const deleteBtn = event.target.closest('button[data-action="delete"]');
        if (!deleteBtn || !taskListEl.contains(deleteBtn)) {
            return;
        }

        const taskId = deleteBtn.dataset.id;
        tasks = tasks.filter((task) => String(task.id) !== String(taskId));
        saveTasksToStorage(tasks);
        feedbackEl.style.color = "#2c3e50";
        feedbackEl.textContent = "Անելիքը հեռացվեց ցուցակից։";
        renderTasks();
    });

    renderTasks();
}

// 12. Սկզբնական գործարկում
setupFilterControls();
setupFormValidation();
setupTasksSection();
fetchAndRenderCatalog();

// Կանչելի օժանդակ ֆունկցիաներ՝ ըստ անհրաժեշտության Console-ից փորձարկելու համար
function demoDom() {
    if (!cardsContainer) {
        return;
    }

    const sampleCard = createExhibitCard({
        id: 901,
        title: "Փորձնական ցուցադրություն",
        description: "Ժամանակավոր քարտ՝ DOM մեթոդների փորձարկման համար։",
        image: "images/exhibit-1.jpg",
        alt: "Փորձնական ցուցադրության նկար",
        category: "Փորձնական",
        value: 25,
        isNew: true
    });
    sampleCard.removeAttribute("id");
    cardsContainer.append(sampleCard);

    const clonedCard = sampleCard.cloneNode(true);
    clonedCard.removeAttribute("id");
    clonedCard.dataset.id = "902";
    const clonedTitle = clonedCard.querySelector("h3");
    if (clonedTitle) {
        clonedTitle.textContent = "Կլոնավորված ցուցադրություն";
    }
    cardsContainer.append(clonedCard);

    const replacementCard = createExhibitCard({
        id: 903,
        title: "Փոխարինված ցուցադրություն",
        description: "Այս քարտը փոխարինել է նախնական փորձնական քարտին։",
        image: "images/exhibit-2.jpg",
        alt: "Փոխարինված ցուցադրության նկար",
        category: "Թարմացված",
        value: 40,
        isNew: false
    });
    replacementCard.removeAttribute("id");
    sampleCard.replaceWith(replacementCard);

    replacementCard.remove();
    clonedCard.remove();
    renderCards(items);
}

function demoBasics() {
    const durationsMinutes = items.map((item) => item.value);
    const rawInput = prompt("Մուտքագրեք տևողության շեմը (րոպեներով, 0 կամ դրական թիվ):");

    if (rawInput === null) {
        console.log("Մուտքագրումը չեղարկվեց (Cancel)։ Հաշվարկը չի կատարվել։");
        return;
    }

    if (rawInput.trim() === "") {
        console.log("Սխալ մուտք․ դատարկ տող կամ միայն բացատներ։ Հաշվարկը չի կատարվել։");
        return;
    }

    const threshold = Number(rawInput);
    if (!Number.isFinite(threshold) || threshold < 0) {
        console.log("Սխալ մուտք․ մուտքագրեք վավեր ոչ բացասական թիվ։ Հաշվարկը չի կատարվել։");
        return;
    }

    const firstDuration = durationsMinutes[0];
    if (firstDuration > threshold) {
        console.log(`Առաջին քարտի տևողությունը (${firstDuration} րոպե) մեծ է շեմից (${threshold} րոպե)։`);
    } else if (firstDuration < threshold) {
        console.log(`Առաջին քարտի տևողությունը (${firstDuration} րոպե) փոքր է շեմից (${threshold} րոպե)։`);
    } else {
        console.log(`Առաջին քարտի տևողությունը (${firstDuration} րոպե) հավասար է շեմին (${threshold} րոպե)։`);
    }

    let totalMinutes = 0;
    let maxDuration = durationsMinutes[0];
    let aboveThresholdCount = 0;

    for (const duration of durationsMinutes) {
        totalMinutes += duration;
        if (duration > maxDuration) {
            maxDuration = duration;
        }
        if (duration > threshold) {
            aboveThresholdCount++;
        }
    }

    console.log(`Ընդհանուր տևողությունը՝ ${totalMinutes} րոպե`);
    console.log(`Առավելագույն տևողությունը՝ ${maxDuration} րոպե`);
    console.log(`Շեմից (${threshold} րոպե) մեծ քարտերի քանակը՝ ${aboveThresholdCount}`);

    let allEqual = true;
    for (let i = 0; i < durationsMinutes.length; i++) {
        console.log(`Քարտ #${i + 1}՝ ${durationsMinutes[i]} րոպե`);
        if (durationsMinutes[i] !== firstDuration) {
            allEqual = false;
        }
    }

    if (allEqual) {
        console.log("Հատուկ դեպք․ բոլոր քարտերի տևողությունները հավասար են։");
    }

    if (aboveThresholdCount === 0) {
        console.log(`Հատուգ դեպք․ ${threshold} րոպե շեմից մեծ տևողությամբ ոչ մի քարտ չկա։`);
    }
}