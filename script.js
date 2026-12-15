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

