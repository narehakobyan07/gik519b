
"use strict";

// =====================================================
// ԿԱՅՔԻ ԱՆՎԱՆՈՒՄԸ ԵՎ ՏԱՐԲԵՐԱԿԸ
// =====================================================

const siteName = "Հայաստան Տուր";
const variant = "N3";

console.log("Կայքի անվանումը:", siteName);
console.log("Տարբերակը:", variant);


// =====================================================
// ՕԲՅԵԿՏՆԵՐԻ ԵՎ ԶԱՆԳՎԱԾԻ ՏՎՅԱԼՆԵՐ
// =====================================================

// Յուրաքանչյուր օբյեկտ նկարագրում է մեկ զբոսաշրջային ուղևորություն։

const items = [
    {
        id: 1,
        title: "Գառնի և Գեղարդ",
        image: "../images/garni.png",
        alt: "Գառնիի հեթանոսական տաճար",
        description: "Բացահայտեք Գառնիի հեթանոսական տաճարը և Գեղարդի վանական համալիրը։ Այս ճանապարհորդությունը համատեղում է Հայաստանի պատմությունը, մշակույթը և բնության գեղեցկությունը։",
        price: "25,000 դրամ",
        duration: "1 օր",
        badge: "Հատուկ առաջարկ",
        category: "Կոտայք",
        value: 1,
        isNew: true
    },
    {
        id: 2,
        title: "Սևան",
        image: "../images/garni.png",
        alt: "Սևանա լիճ",
        description: "Հանգստացեք Սևանա լճի ափին, այցելեք Սևանավանք և բացահայտեք Հայաստանի բնության գեղեցկությունը։",
        price: "20,000 դրամ",
        duration: "1 օր",
        category: "Գեղարքունիք",
        value: 1,
        isNew: false
    },
    {
        id: 3,
        title: "Տաթև",
        image: "../images/tatev.png",
        alt: "Տաթևի վանական համալիր",
        description: "Այցելեք Տաթևի վանք, օգտվեք աշխարհի երկար ճոպանուղիներից մեկից և բացահայտեք Սյունիքի պատմամշակութային ժառանգությունը։",
        price: "45,000 դրամ",
        duration: "2 օր",
        category: "Սյունիք",
        value: 2,
        isNew: true
    },
    {
        id: 4,
        title: "Դիլիջան",
        image: "../images/garni.png",
        alt: "Դիլիջանի բնություն",
        description: "Բացահայտեք Դիլիջանի անտառները, հին քաղաքային փողոցները և Հաղարծինի վանական համալիրը։",
        price: "22,000 դրամ",
        duration: "1 օր",
        category: "Տավուշ",
        value: 1,
        isNew: false
    },
    {
        id: 5,
        title: "Խոր Վիրապ",
        image: "../images/tatev.png",
        alt: "Խոր Վիրապի վանք",
        description: "Այցելեք Խոր Վիրապի վանքը և վայելեք Արարատ լեռան գեղեցիկ տեսարանը։",
        price: "18,000 դրամ",
        duration: "1 օր",
        category: "Արարատ",
        value: 1,
        isNew: false
    },
    {
        id: 6,
        title: "Ամբերդ",
        image: "../images/garni.png",
        alt: "Ամբերդ ամրոց",
        description: "Ճանաչեք միջնադարյան Ամբերդ ամրոցը և Հայաստանի պատմական ճարտարապետական ժառանգությունը։",
        price: "30,000 դրամ",
        duration: "2 օր",
        category: "Արագածոտն",
        value: 2,
        isNew: true
    }
];


// Տևողությունները ստանում ենք items զանգվածից։

const tourDurations = items.map(item => item.value);

console.log("Տուրերի տևողությունները:", tourDurations);


// =====================================================
// PROMPT ԵՎ ՀԱՇՎԱՐԿՆԵՐ
// =====================================================

// Prompt-ը և դրա հետ կապված բոլոր հաշվարկները
// տեղափոխված են առանձին ֆունկցիայի մեջ։

function demoBasics() {

    // Օգտվողից ստանում ենք շեմային արժեքը։

    const userInput = prompt(
        "Մուտքագրեք տուրի տևողության շեմը օրերով:"
    );

    // Ստուգում ենք մուտքագրված արժեքը։

    if (userInput === null) {

        console.log("Օգտվողը չեղարկել է մուտքագրումը։");

    } else if (userInput.trim() === "") {

        console.log("Սխալ․ մուտքագրված արժեքը դատարկ է։");

    } else {

        const threshold = Number(userInput);

        if (!Number.isFinite(threshold)) {

            console.log("Սխալ․ անհրաժեշտ է մուտքագրել թիվ։");

        } else if (threshold < 0) {

            console.log("Սխալ․ տևողությունը չի կարող բացասական լինել։");

        } else {

            // Համեմատում ենք առաջին տուրի տևողությունը շեմի հետ։

            if (tourDurations[0] > threshold) {

                console.log(
                    "Առաջին տուրի տևողությունը մեծ է մուտքագրված շեմից։"
                );

            } else if (tourDurations[0] < threshold) {

                console.log(
                    "Առաջին տուրի տևողությունը փոքր է մուտքագրված շեմից։"
                );

            } else {

                console.log(
                    "Առաջին տուրի տևողությունը հավասար է մուտքագրված շեմին։"
                );

            }

            // Հաշվարկների նախապատրաստում։

            let sum = 0;
            let maxDuration = tourDurations[0];
            let countAboveThreshold = 0;

            console.log("Տուրերի տևողությունները՝ առանձին:");

            // for ցիկլ։

            for (let i = 0; i < tourDurations.length; i++) {

                const duration = tourDurations[i];

                sum += duration;

                if (duration > maxDuration) {
                    maxDuration = duration;
                }

                if (duration > threshold) {
                    countAboveThreshold++;
                }

                console.log(
                    "Տուր",
                    i + 1,
                    "—",
                    duration,
                    "օր"
                );

            }

            // for...of ցիկլ։

            console.log("for...of ցիկլի արդյունքները:");

            for (const duration of tourDurations) {

                console.log("Տևողություն:", duration, "օր");

            }

            // Ստուգում ենք՝ արդյոք բոլոր արժեքները հավասար են։

            let allEqual = true;

            for (let i = 1; i < tourDurations.length; i++) {

                if (tourDurations[i] !== tourDurations[0]) {

                    allEqual = false;
                    break;

                }

            }

            if (allEqual) {

                console.log("Բոլոր տուրերի տևողությունները հավասար են։");

            } else {

                console.log("Տուրերի տևողությունները հավասար չեն։");

            }

            // Ստուգում ենք՝ կա՞ արդյոք շեմից մեծ արժեք։

            let noMatchingValues = true;

            for (const duration of tourDurations) {

                if (duration > threshold) {

                    noMatchingValues = false;
                    break;

                }

            }

            if (noMatchingValues) {

                console.log(
                    "Շեմից մեծ տևողությամբ տուրեր չկան։"
                );

            } else {

                console.log(
                    "Կան շեմից մեծ տևողությամբ տուրեր։"
                );

            }

            // Վերջնական արդյունքներ։

            console.log("========== ՀԱՇՎԱՐԿՆԵՐ ==========");

            console.log("Տուրերի ընդհանուր քանակը:", tourDurations.length);

            console.log("Տևողությունների գումարը:", sum, "օր");

            console.log("Առավելագույն տևողությունը:", maxDuration, "օր");

            console.log(
                "Շեմից մեծ տևողությամբ տուրերի քանակը:",
                countAboveThreshold
            );

            console.log("Մուտքագրված շեմը:", threshold, "օր");

            console.log("===============================");

        }

    }

}


// =====================================================
// ՖՈՒՆԿՑԻԱՆԵՐ, MAP, FILTER, FIND ԵՎ JSON
// =====================================================


// 1. Սովորական function հայտարարությամբ
// հաշվում ենք տուրերի տևողությունների գումարը։

function calculateTotalValue(tourItems) {

    let total = 0;

    for (const item of tourItems) {

        total += item.value;

    }

    return total;

}


// 2. Սլաքային ֆունկցիայով հաշվում ենք միջին տևողությունը։

const calculateAverageValue = (tourItems) => {

    if (tourItems.length === 0) {

        return 0;

    }

    return calculateTotalValue(tourItems) / tourItems.length;

};


// 3. map() — ստանում ենք տուրերի վերնագրերի նոր զանգվածը։

const tourTitles = items.map(item => item.title);


// 4. filter() — ստանում ենք այն տուրերը,
// որոնց տևողությունը մեծ է տրված շեմից։

const filterToursByDuration = (tourItems, threshold) => {

    return tourItems.filter(item => item.value > threshold);

};


// 5. find() — գտնում ենք տուրը ըստ id-ի։

const findTourById = (tourItems, id) => {

    return tourItems.find(item => item.id === id);

};


// 6. Լաբորատոր 11-ի փորձարկումներ։

function demoLab11() {

    console.log("========== LABORATORY 11 ==========");

    console.log("Տուրերի քանակը:", items.length);

    console.log(
        "Տևողությունների գումարը:",
        calculateTotalValue(items),
        "օր"
    );

    console.log(
        "Միջին տևողությունը:",
        calculateAverageValue(items),
        "օր"
    );

    console.log("Վերնագրերի նոր զանգվածը:", tourTitles);

    console.log(
        "Մեկ օրից ավելի տևողությամբ տուրերը:",
        filterToursByDuration(items, 1)
    );

    // Գտնված ID-ի փորձարկում։

    const foundTour = findTourById(items, 1);

    if (foundTour !== undefined) {

        console.log("Գտնված տուր:", foundTour);
        console.log("Տուրի անվանումը:", foundTour.title);

    } else {

        console.log("Տուրը չի գտնվել։");

    }

    // Չգտնված ID-ի փորձարկում։

    const missingTour = findTourById(items, 100);

    if (missingTour !== undefined) {

        console.log("Գտնված տուր:", missingTour.title);

    } else {

        console.log("ID 100-ով տուր չի գտնվել։");

    }

    // Դատարկ զանգվածի փորձարկում։

    console.log(
        "Դատարկ զանգվածի գումարը:",
        calculateTotalValue([])
    );

    console.log(
        "Դատարկ զանգվածի միջինը:",
        calculateAverageValue([])
    );

    // JSON.stringify() — զանգվածը դարձնում ենք JSON տող։

    const jsonText = JSON.stringify(items);

    console.log("JSON տողը:", jsonText);
    console.log("JSON տողի տիպը:", typeof jsonText);

    // JSON.parse() — JSON տողից վերականգնում ենք զանգվածը։

    const restoredItems = JSON.parse(jsonText);

    console.log("Վերականգնված զանգվածը:", restoredItems);
    console.log("Վերականգնված զանգվածի տիպը:", typeof restoredItems);

    // Համեմատում ենք սկզբնական և վերականգնված տվյալները։

    const isEqual = items.every((item, index) => {

        return item.id === restoredItems[index].id &&
            item.title === restoredItems[index].title &&
            item.value === restoredItems[index].value &&
            item.category === restoredItems[index].category &&
            item.isNew === restoredItems[index].isNew;

    });

    console.log("Տվյալները համընկնո՞ւմ են:", isEqual);

    console.log("===================================");

}


// Լաբորատոր 11-ի փորձարկումը։

demoLab11();


// =====================================================
// DOM ԵՎ ՔԱՐՏԵՐԻ ՍՏԵՂԾՈՒՄ
// =====================================================


// 1. DOM տարրերի որոնում querySelector և querySelectorAll մեթոդներով։

const pageHeading = document.querySelector("#routes h2");
const cardsParent = document.querySelector(".tour-cards");
const navLinks = document.querySelectorAll(".nav-links a");


// 2. renderCards() ֆունկցիան ստեղծում է քարտերը DOM մեթոդներով։

function renderCards(tourItems) {

    if (!cardsParent) {

        return;

    }

    // Մաքրում ենք նախկին քարտերը։

    cardsParent.replaceChildren();

    // Ստուգում ենք դատարկ զանգվածը։

    if (tourItems.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.classList.add("empty-message");
        emptyMessage.textContent = "Այս պահին ուղևորություններ չկան։";

        cardsParent.append(emptyMessage);

        return;

    }

    tourItems.forEach((item) => {

        // Քարտի հիմնական տարրը։

        const card = document.createElement("article");

        card.classList.add("tour-card");
        card.dataset.id = item.id;

        // Նոր տուրի նշումը։

        if (item.isNew) {

            const badge = document.createElement("span");

            badge.classList.add("tour-badge");
            badge.textContent = item.badge || "Նոր տուր";

            card.append(badge);

        } else if (item.badge) {

            const badge = document.createElement("span");

            badge.classList.add("tour-badge");
            badge.textContent = item.badge;

            card.append(badge);

        }

        // Նկարը։

        const image = document.createElement("img");

        image.src = item.image;
        image.alt = item.alt;

        card.append(image);

        // Վերնագիրը։

        const heading = document.createElement("h3");

        heading.textContent = item.title;

        card.append(heading);

        // Նկարագրությունը։

        const description = document.createElement("p");

        description.classList.add("tour-description");
        description.textContent = item.description;

        card.append(description);

        // Տվյալների տողը։

        const meta = document.createElement("div");

        meta.classList.add("tour-meta");

        const price = document.createElement("span");

        price.classList.add("tour-price");
        price.textContent = item.price;

        const duration = document.createElement("span");

        duration.classList.add("tour-duration");
        duration.textContent = item.duration;

        meta.append(price, duration);

        card.append(meta);

        // Գործողության հղումը։

        const action = document.createElement("a");

        action.classList.add("tour-link");
        action.href = "#booking";
        action.textContent = "Ամրագրել";

        card.append(action);

        // Քարտը ավելացնում ենք էջում։

        cardsParent.append(card);

    });

}


// 3. Ընտրված քարտի ընդգծում classList մեթոդներով։

if (cardsParent) {

    cardsParent.addEventListener("click", (event) => {

        // Եթե սեղմել ենք ամրագրման հղումը,
        // քարտի ընտրված վիճակը չենք փոխում։

        if (event.target.closest(".tour-link")) {

            return;

        }

        const clickedCard = event.target.closest(".tour-card");

        if (!clickedCard) {

            return;

        }

        const isSelected = clickedCard.classList.toggle("is-selected");

        // Մյուս քարտերից հեռացնում ենք ընտրված վիճակը։

        if (isSelected) {

            cardsParent.querySelectorAll(".tour-card").forEach((card) => {

                if (card !== clickedCard) {

                    card.classList.remove("is-selected");

                }

            });

            clickedCard.classList.add("is-selected");

        }

    });

}


// 4. demoDom() ֆունկցիան ցուցադրում է DOM մեթոդների աշխատանքը։

function demoDom() {

    if (!cardsParent) {

        return;

    }

    // Ստեղծում ենք փորձնական քարտ։

    const testCard = document.createElement("article");

    testCard.classList.add("tour-card", "dom-test-card");
    testCard.dataset.id = "dom-test";

    const testHeading = document.createElement("h3");

    testHeading.textContent = "Փորձնական DOM քարտ";

    const testText = document.createElement("p");

    testText.textContent =
        "Այս քարտը ստեղծվել է միայն DOM մեթոդները ցուցադրելու համար։";

    testCard.append(testHeading, testText);

    // append() — ավելացնում ենք փորձնական քարտը։

    cardsParent.append(testCard);

    // cloneNode(true) — ստեղծում ենք քարտի ամբողջական պատճենը։

    const clonedCard = testCard.cloneNode(true);

    // replaceWith() — սկզբնական քարտը փոխարինում ենք պատճենով։

    testCard.replaceWith(clonedCard);

    // remove() — հեռացնում ենք փորձնական պատճենը։

    clonedCard.remove();

    // Վերականգնում ենք հիմնական վեց քարտերը։

    renderCards(items);

}


// 5. Լաբորատոր 12-ի հիմնական փորձարկումները։

if (pageHeading && cardsParent) {

    // Փոխում ենք վերնագիրը և ավելացնում HTML հատկանիշ։

    pageHeading.textContent =
        "Բացահայտեք Հայաստանի զբոսաշրջային երթուղիները";

    pageHeading.setAttribute("data-dom-lab", "12");

    // querySelectorAll()-ով գտնված նավիգացիոն հղումներին
    // ավելացնում ենք տվյալային հատկանիշ։

    navLinks.forEach((link, index) => {

        link.setAttribute("data-nav-index", String(index + 1));

    });

    // Առաջին ցուցադրում։

    renderCards(items);

    // Կրկնակի render-ի փորձարկում։

    renderCards(items);

    console.log(
        "Քարտերի քանակը կրկնակի render-ից հետո:",
        cardsParent.querySelectorAll(".tour-card").length
    );

    // Դատարկ զանգվածի փորձարկում։

    renderCards([]);

    console.log(
        "Դատարկ զանգվածի հաղորդագրությունը:",
        cardsParent.textContent.trim()
    );

    // DOM մեթոդների փորձարկում և հիմնական քարտերի վերականգնում։

    demoDom();

    console.log(
        "Վերջնական քարտերի քանակը:",
        cardsParent.querySelectorAll(".tour-card").length
    );

}


// =====================================================
// PROMPT-Ի ԿԱՆՉԸ ԿՈՃԱԿԻ ՄԻՋՈՑՈՎ
// =====================================================

// Prompt-ը կաշխատի միայն կոճակը սեղմելուց հետո։

const basicsButton = document.querySelector("#run-basics-demo");

if (basicsButton) {

    basicsButton.addEventListener("click", demoBasics);

}
