(function () {
    "use strict";

    const items = [
        {
            id: 1,
            title: "Կանաչ Երևան 2025",
            category: "Էկոլոգիա",
            value: 3,
            location: "Երևան",
            image: "eco-program.jpg",
            alt: "Կամավորներ ծառ են տնկում Երևանում",
            description: "Ծրագիրն ուղղված է Երևանի կանաչ ծածկույթի ավելացմանը, ծառատնկմանը և կանաչ գոտիների խնամքին։",
            isNew: true,
            link: "register.html"
        },
        {
            id: 2,
            title: "Կրթական կամուրջ",
            category: "Կրթություն",
            value: 5,
            location: "Գորիս",
            image: "education-program.jpg",
            alt: "Կամավոր ուսուցիչ դասաժամ է անցկացնում",
            description: "Կամավոր ուսուցիչներ մեկնում են մարզեր՝ մաթեմատիկա, ծրագրավորում և անգլերեն դասավանդելու։",
            isNew: false,
            link: "register.html"
        },
        {
            id: 3,
            title: "Հոգատար ձեռք",
            category: "Սոցիալական",
            value: 4,
            location: "Երևան",
            image: "social-program.jpg",
            alt: "Կամավորը օգնում է տարեցներին",
            description: "Աջակցություն և հոգատարություն ավագ քաղաքացիներին ու խոցելի խմբերին մեկուսացումը նվազեցնելու նպատակով։",
            isNew: false,
            link: "register.html"
        },
        {
            id: 4,
            title: "Արյան կաթիլ",
            category: "Առողջություն",
            value: 2,
            location: "Երևան",
            image: "health-program.jpg",
            alt: "Արյան դոնորության ակցիա",
            description: "Արյան դոնորության կամավորական արշավներ և հանրային առողջության իրազեկման միջոցառումներ։",
            isNew: false,
            link: "register.html"
        },
        {
            id: 5,
            title: "Ազգային ժառանգություն",
            category: "Մշակույթ",
            value: 6,
            location: "Գառնի",
            image: "culture-program.jpg",
            alt: "Մշակութային ժառանգության պահպանում",
            description: "Պատմամշակութային հուշարձանների բարեկարգման, պահպանման և ուղեկցող էքսկուրսիաների կազմակերպում։",
            isNew: false,
            link: "register.html"
        },
        {
            id: 6,
            title: "Առողջ ապրելակերպ",
            category: "Սպորտ",
            value: 4,
            location: "Երևան",
            image: "sport-program.jpg",
            alt: "Մարզական միջոցառումների կազմակերպում",
            description: "Մարզական բացօթյա խաղերի և համայնքային վազքարշավների կազմակերպում երիտասարդների համար։",
            isNew: false,
            link: "register.html"
        }
    ];

    const programsData = JSON.parse(JSON.stringify(items));

    function createProgramCard(item) {
        const article = document.createElement("article");
        article.className = "program-card";
        article.dataset.id = String(item.id);
        article.dataset.category = item.category;
        article.dataset.hours = String(item.value);

        if (item.isNew) {
            const badge = document.createElement("span");
            badge.className = "badge-new";
            badge.textContent = "Նոր ծրագիր";
            article.appendChild(badge);
        }

        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.alt;
        img.width = 400;
        img.height = 180;
        figure.appendChild(img);

        const body = document.createElement("div");
        body.className = "card-body";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = item.category;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const desc = document.createElement("p");
        desc.textContent = item.description;

        const metaRow = document.createElement("div");
        metaRow.className = "card-meta-row";

        const locSpan = document.createElement("span");
        locSpan.textContent = "📍 " + item.location;

        const hoursSpan = document.createElement("span");
        hoursSpan.className = "program-hours";
        hoursSpan.textContent = "⏱️ " + item.value + " ժամ";

        metaRow.append(locSpan, hoursSpan);

        const actionDiv = document.createElement("div");
        actionDiv.className = "card-action";

        const joinLink = document.createElement("a");
        joinLink.className = "btn-join";
        joinLink.href = `${item.link}?program=${encodeURIComponent(item.title)}`;
        joinLink.textContent = "Միանալ";

        actionDiv.appendChild(joinLink);
        body.append(tag, title, desc, metaRow, actionDiv);
        article.append(figure, body);

        return article;
    }

    function renderCards(list) {
        const grid = document.getElementById("cards-grid");
        if (!grid) return;

        grid.replaceChildren();
        const fragment = document.createDocumentFragment();

        list.forEach(item => {
            fragment.appendChild(createProgramCard(item));
        });

        grid.appendChild(fragment);
    }

    function calculateStats(list, threshold) {
        const durations = list.map(item => item.value);
        const total = durations.reduce((sum, h) => sum + h, 0);
        const max = durations.length ? Math.max(...durations) : 0;
        const aboveThreshold = list.filter(item => item.value > threshold).length;
        const sampleCulture = list.find(item => item.category === "Մշակույթ");

        return { total, max, aboveThreshold, sampleCulture };
    }

    function renderStats(list, threshold) {
        const statsSection = document.getElementById("stats-section");
        if (!statsSection) return;

        const stats = calculateStats(list, threshold);
        const longTitles = list
            .filter(item => item.value >= 4)
            .map(item => `${item.title} (${item.value} ժ)`)
            .join(", ") || "Չկան";

        statsSection.innerHTML = `
            <div class="stats-box">
                <h3>📊 №14 Ծրագրերի տվյալների վերլուծություն</h3>
                <p><strong>Ընդհանուր տևողություն՝</strong> ${stats.total} ժամ</p>
                <p><strong>Առավելագույն տևողություն՝</strong> ${stats.max} ժամ</p>
                <p><strong>${threshold} ժամից մեծ տևողությամբ ծրագրեր՝</strong> ${stats.aboveThreshold} հատ</p>
                <p><strong>4+ ժամ տևողությամբ ծրագրեր՝</strong> ${longTitles}</p>
            </div>
        `;
    }

    renderCards(programsData);
    renderStats(programsData, 3);

    const gridEl = document.getElementById("cards-grid");
    const domLog = document.getElementById("dom-lab-log");

    function logDomAction(message) {
        if (!domLog) return;
        const item = document.createElement("li");
        item.textContent = message;
        domLog.prepend(item);
    }

    const btnHighlightFirst = document.getElementById("dom-highlight-first");
    if (btnHighlightFirst && gridEl) {
        btnHighlightFirst.addEventListener("click", function () {
            const allCards = gridEl.querySelectorAll(".program-card");
            allCards.forEach(c => c.classList.remove("dom-highlighted"));

            const firstCard = gridEl.firstElementChild;
            if (firstCard) {
                firstCard.classList.add("dom-highlighted");
                const heading = firstCard.querySelector("h3");
                logDomAction("Ընդգծվեց առաջին քարտը՝ " + (heading ? heading.textContent : ""));
            }
        });
    }

    const categorySelect = document.getElementById("dom-category-filter");
    if (categorySelect) {
        categorySelect.addEventListener("change", function () {
            const selected = this.value;
            const filtered = selected === "all"
                ? programsData
                : programsData.filter(item => item.category === selected);

            renderCards(filtered);
            renderStats(filtered, 3);
            logDomAction(`Ֆիլտրվեց ըստ «${selected}» (ցուցադրված քարտեր՝ ${filtered.length})`);
        });
    }

    let tempCounter = 1;
    const btnAddTemp = document.getElementById("dom-add-card");
    if (btnAddTemp && gridEl) {
        btnAddTemp.addEventListener("click", function () {
            const extraCard = createProgramCard({
                id: 100 + tempCounter,
                title: `Հատուկ ակցիա #${tempCounter}`,
                category: "Էկոլոգիա",
                value: 5,
                location: "Դիլիջան",
                image: "eco-program.jpg",
                alt: "Հատուկ կամավորական ակցիա",
                description: "DOM-ով դինամիկ ստեղծված փորձնական կամավորական ծրագրի քարտ։",
                isNew: true,
                link: "register.html"
            });
            extraCard.classList.add("dom-temp-card");
            gridEl.appendChild(extraCard);
            logDomAction(`Ավելացվեց նոր DOM քարտ՝ «Հատուկ ակցիա #${tempCounter}»`);
            tempCounter++;
        });
    }

    const btnRemoveLast = document.getElementById("dom-remove-last");
    if (btnRemoveLast && gridEl) {
        btnRemoveLast.addEventListener("click", function () {
            const lastCard = gridEl.lastElementChild;
            if (lastCard) {
                const titleText = lastCard.querySelector("h3")?.textContent || "Քարտ";
                lastCard.remove();
                logDomAction(`Հեռացվեց վերջին DOM քարտը՝ «${titleText}»`);
            }
        });
    }

    const btnResetDom = document.getElementById("dom-reset");
    if (btnResetDom) {
        btnResetDom.addEventListener("click", function () {
            if (categorySelect) categorySelect.value = "all";
            renderCards(programsData);
            renderStats(programsData, 3);
            logDomAction("Վերականգնվեցին բոլոր սկզբնական քարտերը items զանգվածից");
        });
    }

    document.querySelectorAll(".dv-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const target = document.getElementById(btn.dataset.target);
            if (!target) return;
            const hidden = target.classList.toggle(btn.dataset.class);
            btn.textContent = hidden ? "Ցույց տալ «Տարր 2»-ը" : "Թաքցնել «Տարր 2»-ը";
        });
    });
})();