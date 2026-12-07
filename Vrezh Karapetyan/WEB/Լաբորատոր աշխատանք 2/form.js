// =====================================================
// Գրանցման ձևի վավերացում (register.html)
// =====================================================
const form = document.getElementById("reg-form");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const lesson = document.getElementById("lesson");
const formStatus = document.getElementById("form-status");

// index.html-ի քարտի «Գրանցվել» հղումից եկած ?lesson=ID-ով նախընտրում է դասը
const preset = new URLSearchParams(location.search).get("lesson");
if (preset && Array.from(lesson.options).some(function (o) { return o.value === preset; })) {
  lesson.value = preset;
}

// Սխալի հաղորդագրություն + aria-invalid
function setError(field, message) {
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

// Վերադարձնում է սխալ դաշտերի զանգվածը՝ էջի հերթականությամբ
function validateForm() {
  const invalid = [];

  if (fullname.value.trim().length < 2) {
    setError(fullname, "Անունը պետք է ունենա առնվազն 2 նիշ։");
    invalid.push(fullname);
  } else {
    setError(fullname, "");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    setError(email, "Մուտքագրեք վավեր էլ. հասցե։");
    invalid.push(email);
  } else {
    setError(email, "");
  }

  if (lesson.value === "") {
    setError(lesson, "Ընտրեք դաս։");
    invalid.push(lesson);
  } else {
    setError(lesson, "");
  }

  return invalid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const invalid = validateForm();

  if (invalid.length > 0) {
    formStatus.textContent = "";
    invalid[0].focus();                    // առաջին սխալ դաշտը ստանում է focus
    return;
  }

  // Մնացած դաշտերի (հեռախոս, տարիք, ժամ, համաձայնություն) ստանդարտ ստուգում
  if (!form.checkValidity()) {
    formStatus.textContent = "";
    form.reportValidity();
    return;
  }

  // textContent-ը փոխարինում է տեքստը, ուստի կրկնակի submit-ը հաղորդագրությունը չի կրկնօրինակում
  formStatus.textContent = "Շնորհակալություն, " + fullname.value.trim() +
    "։ Սա ուսումնական ձև է, տվյալները չեն ուղարկվել։";
});
