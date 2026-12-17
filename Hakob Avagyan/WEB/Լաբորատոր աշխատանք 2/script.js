(function () {
    "use strict";

    const STORAGE_TODOS_KEY = "akt_volunteer_todos_v1";

    const FALLBACK_ITEMS = [
        {
            id: 1,
            title: "Կանաչ Երևան 2025",
            category: "Էկոլոգիա",
            value: 3,
            location: "Երևան",
            image: "eco-program.jpg",
            alt: "Կամավորներ ծառ են տնկում Երևանում",
            description: "Ծրագիրն ուղղված է Երևանի կանաչ ծածկույթի ավելացմանը, ծառատնկմանը և կանաչ գոտիների խնամքին։",
            isNew: true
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
            isNew: false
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
            isNew: false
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
            isNew: false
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
            isNew: false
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
            isNew: false
        }
    ];

    const gridEl = document.getElementById("cards-grid");
    const stateBox = document.getElementById("catalog-state");
    const searchInput = document.getElementById("search-title");
    const categorySelect = document.getElementById("filter-category");
    const resetFiltersBtn = document.getElementById("reset-filters");
    const reloadJsonBtn = document.getElementById("reload-json");
    const simulateErrorBtn = document.getElementById("simulate-error");

    const programSelect = document.getElementById("selected-program");
    const joinForm = document.getElementById("join-program-form");
    const volunteerNameInput = document.getElementById("volunteer-name");
    const formErrorEl = document.getElementById("join-form-error");
    const formSuccessEl = document.getElementById("join-form-success");

    const todoForm = document.getElementById("todo-form");
    const todoInput = document.getElementById("todo-input");
    const todoProgramSelect = document.getElementById("todo-program-select");
    const todoListEl = document.getElementById("todo-list");

    let catalogItems = [];
    let selectedProgramId = null;
    let todos = loadTodosFromStorage();

    function setCatalogState(status, message) {
        if (!stateBox) return;
        stateBox.className = "catalog-state state-" + status;
        stateBox.textContent = message;
        stateBox.style.display = "block";
    }

    function hideCatalogState() {
        if (!stateBox) return;
        stateBox.style.display = "none";
    }

    function createProgramCard(item) {
        const article = document.createElement("article");
        article.className = "program-card";
        article.dataset.id = String(item.id);
        if (String(item.id) === String(selectedProgramId)) {
            article.classList.add("is-selected");
        }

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

        const selectBtn = document.createElement("button");
        selectBtn.type = "button";
        selectBtn.className = "btn-select-card";
        selectBtn.textContent = String(item.id) === String(selectedProgramId)
            ? "✓ Ընտրված է ձևում"
            : "Ընտրել ձևում";
        selectBtn.addEventListener("click", function () {
            selectProgramForForm(item.id, true);
        });

        const joinLink = document.createElement("a");
        joinLink.className = "btn-join";
        joinLink.href = `#join-section`;
        joinLink.textContent = "Միանալ";
        joinLink.addEventListener("click", function () {
            selectProgramForForm(item.id, false);
        });

        actionDiv.append(selectBtn, joinLink);
        body.append(tag, title, desc, metaRow, actionDiv);
        article.append(figure, body);

        return article;
    }

    function populateProgramSelects(items) {
        const optionsHtml = items
            .map(item => `<option value="${item.id}">${item.title} (${item.category} — ${item.value} ժ)</option>`)
            .join("");

        if (programSelect) {
            const currentVal = programSelect.value;
            programSelect.innerHTML = `<option value="">— Պարտադիր ընտրեք ծրագիրը —</option>${optionsHtml}`;
            if (currentVal && items.some(i => String(i.id) === String(currentVal))) {
                programSelect.value = currentVal;
            }
        }

        if (todoProgramSelect) {
            const currentTodoVal = todoProgramSelect.value;
            todoProgramSelect.innerHTML = `<option value="">Ընդհանուր ծրագիր</option>${optionsHtml}`;
            if (currentTodoVal && items.some(i => String(i.id) === String(currentTodoVal))) {
                todoProgramSelect.value = currentTodoVal;
            }
        }
    }

    function selectProgramForForm(id, scrollToForm) {
        selectedProgramId = id ? String(id) : null;
        if (programSelect) {
            programSelect.value = selectedProgramId || "";
            if (formErrorEl && programSelect.value) {
                formErrorEl.style.display = "none";
            }
        }
        applySearchAndFilter();

        if (scrollToForm && joinForm) {
            joinForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }

    function applySearchAndFilter() {
        if (!gridEl) return;

        const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
        const selectedCategory = categorySelect ? categorySelect.value : "all";

        const filtered = catalogItems.filter(item => {
            const matchesTitle = item.title.toLowerCase().includes(query);
            const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
            return matchesTitle && matchesCategory;
        });

        gridEl.replaceChildren();

        if (catalogItems.length === 0) {
            setCatalogState("empty", "Կատալոգում կամավորական ծրագրեր առկա չեն։");
            return;
        }

        if (filtered.length === 0) {
            setCatalogState("empty", "Նշված որոնման կամ «Գործունեության ոլորտ» զտիչի պայմաններով ծրագրեր չեն գտնվել։");
            return;
        }

        hideCatalogState();
        const fragment = document.createDocumentFragment();
        filtered.forEach(item => fragment.appendChild(createProgramCard(item)));
        gridEl.appendChild(fragment);
    }

    async function loadCatalogFromJson(forceError) {
        setCatalogState("loading", "⏳ Բեռնվում են կամավորական ծրագրերը JSON-ից...");
        if (gridEl) gridEl.replaceChildren();

        try {
            if (forceError) {
                throw new Error("Սիմուլացված ցանցային կամ JSON բեռնման սխալ։");
            }

            const response = await fetch("programs.json", { cache: "no-store" });
            if (!response.ok) {
                throw new Error("HTTP սխալ՝ " + response.status);
            }

            const rawText = await response.text();
            const parsed = JSON.parse(rawText);
            catalogItems = Array.isArray(parsed) ? parsed : [];

            populateProgramSelects(catalogItems);
            applySearchAndFilter();
            setCatalogState("success", `✓ Բեռնված է ${catalogItems.length} կամավորական ծրագիր (programs.json)։`);
            setTimeout(() => {
                if (stateBox && stateBox.classList.contains("state-success")) {
                    hideCatalogState();
                }
            }, 2500);
        } catch (err) {
            catalogItems = JSON.parse(JSON.stringify(FALLBACK_ITEMS));
            populateProgramSelects(catalogItems);
            applySearchAndFilter();
            setCatalogState(
                "error",
                `⚠ JSON բեռնման սխալ (${err.message})։ Կիրառվել են պահուստային տվյալները։`
            );
        }
    }

    if (joinForm) {
        if (programSelect) {
            programSelect.addEventListener("change", function () {
                selectProgramForForm(this.value, false);
            });
        }

        joinForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const chosenId = programSelect ? programSelect.value : "";
            const volunteerName = volunteerNameInput ? volunteerNameInput.value.trim() : "";

            if (!chosenId) {
                if (formErrorEl) {
                    formErrorEl.textContent = "Պարտադիր ընտրեք համապատասխան կամավորական ծրագրի քարտը/տարբերակը։";
                    formErrorEl.style.display = "block";
                }
                if (formSuccessEl) formSuccessEl.style.display = "none";
                if (programSelect) programSelect.focus();
                return;
            }

            if (!volunteerName) {
                if (formErrorEl) {
                    formErrorEl.textContent = "Խնդրում ենք մուտքագրել կամավորի անունը։";
                    formErrorEl.style.display = "block";
                }
                if (formSuccessEl) formSuccessEl.style.display = "none";
                if (volunteerNameInput) volunteerNameInput.focus();
                return;
            }

            if (formErrorEl) formErrorEl.style.display = "none";

            const programObj = catalogItems.find(item => String(item.id) === String(chosenId));
            const programTitle = programObj ? programObj.title : "Ընտրված ծրագիր";

            addTodo(`Մասնակցել «${programTitle}» ծրագրին (${volunteerName})`, chosenId);

            if (formSuccessEl) {
                formSuccessEl.textContent = `✓ Դիմումը գրանցվեց «${programTitle}» ծրագրի համար։ Անելիքը պահպանվել է։`;
                formSuccessEl.style.display = "block";
            }

            joinForm.reset();
            selectedProgramId = null;
            applySearchAndFilter();
        });
    }

    function loadTodosFromStorage() {
        try {
            const saved = localStorage.getItem(STORAGE_TODOS_KEY);
            if (!saved) {
                return [
                    {
                        id: Date.now() + 1,
                        text: "Մասնակցել «Կանաչ Երևան 2025» ծրագրին",
                        programId: "1",
                        done: false
                    }
                ];
            }
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed : [];
        } catch (_) {
            return [];
        }
    }

    function saveTodosToStorage() {
        try {
            localStorage.setItem(STORAGE_TODOS_KEY, JSON.stringify(todos));
        } catch (_) {
            // Անտեսել պահեստի սահմանափակումները
        }
    }

    function addTodo(text, programId) {
        const cleanText = String(text || "").trim();
        if (!cleanText) return;

        todos.unshift({
            id: Date.now() + Math.floor(Math.random() * 1000),
            text: cleanText,
            programId: programId || "",
            done: false
        });
        saveTodosToStorage();
        renderTodos();
    }

    function toggleTodo(id) {
        todos = todos.map(t => (t.id === id ? { ...t, done: !t.done } : t));
        saveTodosToStorage();
        renderTodos();
    }

    function deleteTodo(id) {
        todos = todos.filter(t => t.id !== id);
        saveTodosToStorage();
        renderTodos();
    }

    function renderTodos() {
        if (!todoListEl) return;
        todoListEl.replaceChildren();

        if (todos.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.className = "todo-empty";
            emptyLi.textContent = "Անելիքների ցուցակը դատարկ է։ Ավելացրեք առաջադրանք՝ օրինակ «մասնակցել ծրագրին»։";
            todoListEl.appendChild(emptyLi);
            return;
        }

        todos.forEach(todo => {
            const li = document.createElement("li");
            li.className = "todo-item" + (todo.done ? " is-done" : "");

            const leftDiv = document.createElement("div");
            leftDiv.className = "todo-left";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = Boolean(todo.done);
            checkbox.id = "todo-" + todo.id;
            checkbox.addEventListener("change", function () {
                toggleTodo(todo.id);
            });

            const label = document.createElement("label");
            label.htmlFor = "todo-" + todo.id;
            label.textContent = todo.text;

            leftDiv.append(checkbox, label);

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "btn-todo-delete";
            delBtn.textContent = "Հեռացնել";
            delBtn.addEventListener("click", function () {
                deleteTodo(todo.id);
            });

            li.append(leftDiv, delBtn);
            todoListEl.appendChild(li);
        });
    }

    if (todoForm) {
        todoForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const rawText = todoInput ? todoInput.value.trim() : "";
            const chosenProgId = todoProgramSelect ? todoProgramSelect.value : "";

            if (!rawText && !chosenProgId) {
                if (todoInput) todoInput.focus();
                return;
            }

            let finalText = rawText;
            if (chosenProgId) {
                const prog = catalogItems.find(i => String(i.id) === String(chosenProgId));
                if (prog && !finalText) {
                    finalText = `Մասնակցել «${prog.title}» ծրագրին`;
                } else if (prog && finalText) {
                    finalText = `${finalText} — ${prog.title}`;
                }
            }

            addTodo(finalText, chosenProgId);
            if (todoInput) todoInput.value = "";
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", applySearchAndFilter);
    }
    if (categorySelect) {
        categorySelect.addEventListener("change", applySearchAndFilter);
    }
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener("click", function () {
            if (searchInput) searchInput.value = "";
            if (categorySelect) categorySelect.value = "all";
            applySearchAndFilter();
        });
    }
    if (reloadJsonBtn) {
        reloadJsonBtn.addEventListener("click", function () {
            loadCatalogFromJson(false);
        });
    }
    if (simulateErrorBtn) {
        simulateErrorBtn.addEventListener("click", function () {
            loadCatalogFromJson(true);
        });
    }

    renderTodos();
    loadCatalogFromJson(false);
})();