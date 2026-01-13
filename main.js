"use strict";

let students = [];

window.onload = () => {
  const stored = localStorage.getItem("students");
  if (stored) {
    students = JSON.parse(stored);
  }
  displayStudents();
  updateAverage();
};

const addStudent = () => {
  const nameInput = document.getElementById("nameInput");
  const gradeInput = document.getElementById("gradeInput");

  const name = nameInput.value.trim();
  if (name === "" || !isNaN(name)) {
    alert("Debes capturar un nombre válido");
    return;
  }

  const gradeRaw = gradeInput.value.trim();
  const grade = Number(gradeRaw);

  // valida: vacío, NaN, fuera de rango
  if (gradeRaw === "" || Number.isNaN(grade) || grade < 0 || grade > 100) {
    alert("Debes capturar una calificación válida (0-100)");
    return;
  }

  const status = grade >= 70 ? "passed" : "failed";
  students.push({ name, grade, status });

  saveToLocalStorage();
  displayStudents();
  updateAverage();

  nameInput.value = "";
  gradeInput.value = "";
};

const displayStudents = () => {
  const list = document.getElementById("studentList");
  list.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    const s = students[i];

    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <p class="${s.status}">
          ${s.name} | ${s.grade} | ${s.status.toUpperCase()}
        </p>
      </div>
      <div class="row-actions">
        <button class="btn-edit" onclick="editStudent(${i})">Edit</button>
        <button class="btn-delete" onclick="deleteStudent(${i})">Delete</button>
      </div>
    `;

    list.appendChild(li);
  }
};

const updateAverage = () => {
  const avgEl = document.getElementById("averageDisplay");

  if (students.length === 0) {
    avgEl.textContent = "Average Grade: --";
    return;
  }

  let total = 0;
  for (let i = 0; i < students.length; i++) {
    total += students[i].grade;
  }

  const average = total / students.length;
  avgEl.textContent = `Average Grade: ${average.toFixed(2)}`;
};

const saveToLocalStorage = () => {
  localStorage.setItem("students", JSON.stringify(students));
};

const deleteStudent = (index) => {
  students.splice(index, 1);
  saveToLocalStorage();
  displayStudents();
  updateAverage();
};

const editStudent = (index) => {
  const current = students[index];

  const newName = prompt("Nuevo nombre:", current.name);
  if (newName === null) return; // canceló
  const cleanName = newName.trim();
  if (cleanName === "" || !isNaN(cleanName)) {
    alert("Nombre inválido");
    return;
  }

  const newGradeStr = prompt(
    "Nueva calificación (0-100):",
    String(current.grade)
  );
  if (newGradeStr === null) return; // canceló
  const newGrade = Number(newGradeStr.trim());
  if (Number.isNaN(newGrade) || newGrade < 0 || newGrade > 100) {
    alert("Calificación inválida");
    return;
  }

  const status = newGrade >= 70 ? "passed" : "failed";
  students[index] = { name: cleanName, grade: newGrade, status };

  saveToLocalStorage();
  displayStudents();
  updateAverage();
};

const resetAll = () => {
  const ok = confirm("¿Seguro que quieres borrar toda la lista?");
  if (!ok) return;

  students = [];
  localStorage.removeItem("students");
  displayStudents();
  updateAverage();
};

const seedDemo = () => {
  students = [
    { name: "Ana", grade: 95, status: "passed" },
    { name: "Luis", grade: 67, status: "failed" },
    { name: "Marta", grade: 70, status: "passed" },
  ];
  saveToLocalStorage();
  displayStudents();
  updateAverage();
};
