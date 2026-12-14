// 1. Կայքի անունը և տարբերակի համարը
const siteName = "Թանգարան";
const variantNumber = 6;

console.log(`Կայք՝ ${siteName} | Տարբերակ՝ №${variantNumber}`);

// 2. Ցուցադրությունների կատալոգը՝ օբյեկտների զանգված (value = տևողություն՝ րոպե)
const items = [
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

// 5. Մեկ ցուցադրության քարտի կառուցում (createElement + textContent)
function createExhibitCard(item) {
    const article = document.createElement("article");
    article.className = "card";
    article.dataset.id = String(item.id);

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

    const actionLink = document.createElement("a");
    actionLink.className = "btn";
    actionLink.href = `#exhibit-${item.id}`;
    actionLink.textContent = "Մանրամասն";

    actionsEl.append(actionLink);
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

// Սկզբնական ցուցադրում և կրկնակի կանչի ստուգում
renderCards(items);
renderCards(items);

// 7. classList.add, remove, toggle փորձարկում ընտրված քարտի վրա
function highlightSelectedCard() {
    if (!cardsContainer) {
        return;
    }
    const firstCard = cardsContainer.querySelector(".card");
    if (!firstCard) {
        return;
    }

    firstCard.classList.add("selected-card");
    firstCard.classList.toggle("featured-card");
    firstCard.classList.remove("featured-card");
    console.log("Ընտրված քարտի դասերը (classList):", firstCard.className, "| data-id:", firstCard.dataset.id);
}

highlightSelectedCard();

// 8. Առանձին demoDom() ֆունկցիա՝ append, cloneNode(true), replaceWith և remove փորձարկումներով
function demoDom() {
    if (!cardsContainer) {
        console.warn("Քարտերի ծնող տարրը չի գտնվել։");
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

    // 1) append
    cardsContainer.append(sampleCard);
    console.log("1. Ավելացվեց փորձնական քարտ (append)։ Քարտերի քանակը՝", cardsContainer.querySelectorAll(".card").length);

    // 2) cloneNode(true) (առանց կրկնվող id-ի, նոր data-id-ով)
    const clonedCard = sampleCard.cloneNode(true);
    clonedCard.removeAttribute("id");
    clonedCard.dataset.id = "902";
    const clonedTitle = clonedCard.querySelector("h3");
    if (clonedTitle) {
        clonedTitle.textContent = "Կլոնավորված ցուցադրություն";
    }
    cardsContainer.append(clonedCard);
    console.log("2. Կլոնավորվեց քարտը (cloneNode(true))։ Քարտերի քանակը՝", cardsContainer.querySelectorAll(".card").length);

    // 3) replaceWith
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
    console.log("3. Փոխարինվեց առաջին փորձնական քարտը (replaceWith)։");

    // 4) remove
    replacementCard.remove();
    clonedCard.remove();
    console.log("4. Հեռացվեցին փորձնական և կլոնավորված քարտերը (remove)։");

    // Վերականգնել սկզբնական քարտերը և ստուգել կրկնակի ցուցադրումը
    renderCards(items);
    renderCards(items);
}

// 9. Լաբորատոր 10-ի prompt փորձարկումները առանձին ֆունկցիայում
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
        console.log(`Հատուկ դեպք․ ${threshold} րոպե շեմից մեծ տևողությամբ ոչ մի քարտ չկա։`);
    }
}