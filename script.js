// =========================================================
// SPEAKER 1: Isaac Igohe (State, DOM References & Average Helper)
// =========================================================
const students = [
  { id: 1, name: "Amina", html: 78, css: 82, js: 65 },
  { id: 2, name: "Brian", html: 55, css: 60, js: 48 },
  { id: 3, name: "Cynthia", html: 90, css: 88, js: 92 },
  { id: 4, name: "David", html: 70, css: 45, js: 72 },
  { id: 5, name: "Esther", html: 40, css: 52, js: 38 },
  { id: 6, name: "Felix", html: 85, css: 79, js: 81 },
];

let failingOnly = false;

const tbody = document.getElementById("gradebook-body");
const summary = document.getElementById("summary");
const filterBtn = document.getElementById("filter-btn");
const form = document.getElementById("student-form");

function getAverage(student) {
  const total = student.html + student.css + student.js;
  return Number((total / 3).toFixed(1));
}

// =========================================================
// SPEAKER 2: Jordin Wangari (Main Render Function & .fail Logic)
// =========================================================
function render() {
  tbody.innerHTML = "";

  const visibleStudents = failingOnly
    ? students.filter((s) => getAverage(s) < 50)
    : students;

  visibleStudents.forEach((student) => {
    const tr = document.createElement("tr");

const nameTd = document.createElement("td");
nameTd.textContent = student.name;
tr.appendChild(nameTd);

["html", "css", "js"].forEach((subject) => {
  const td = document.createElement("td");
  td.textContent = student[subject];
  td.classList.add("editable");
  enableScoreEditing(td, student, subject);
  tr.appendChild(td);
});

const avg = getAverage(student);
const avgTd = document.createElement("td");
avgTd.textContent = avg;
if (avg < 50) {
  avgTd.classList.add("fail");
}
tr.appendChild(avgTd);

tbody.appendChild(tr);
  });

  updateSummary();
}

// =========================================================
// SPEAKER 3: Sammy Kariuki (Add-Student Form & Validation)
// =========================================================
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("student-name").value.trim();
  const html = Number(document.getElementById("html-score").value);
  const css = Number(document.getElementById("css-score").value);
  const js = Number(document.getElementById("js-score").value);

  if (!name || [html, css, js].some((n) => Number.isNaN(n) || n < 0 || n > 100)) {
    return;
  }

  students.push({
    id: students.length + 1,
    name,
    html,
    css,
    js,
  });

  form.reset();
  render();
})

// SPEAKER 4: Omarsharif Shurie Mumin (Inline Click-to-Edit on Enter)
// =========================================================
function enableScoreEditing(td, student, subject) {
  td.addEventListener("click", () => {
    if (td.querySelector("input")) return;

    const input = document.createElement("input");
    input.type = "number";
    input.min = 0;
    input.max = 100;
    input.value = student[subject];

    td.textContent = "";
    td.appendChild(input);
    input.focus();

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        const newScore = Number(input.value);
        if (input.value !== "" && newScore >= 0 && newScore <= 100) {
          student[subject] = newScore;
          render();
        }
      }
    });
  });
}
// =========================================================
//   raymond & sammy Failing Filter Toggle, Live Summary & Initial Render
// =========================================================
function updateSummary() {
  const failCount = students.filter((s) => getAverage(s) < 50).length;
  summary.textContent = `Total: ${students.length} students | Failing: ${failCount}`;
}

filterBtn.addEventListener("click", () => {
  failingOnly = !failingOnly;
  filterBtn.classList.toggle("active", failingOnly);
  filterBtn.textContent = failingOnly ? "Show all students" : "Show failing only";
  render();
});

render();