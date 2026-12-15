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

