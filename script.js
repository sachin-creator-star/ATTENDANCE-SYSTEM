// DEFAULT STUDENTS
if (!localStorage.getItem("initialized")) {
  localStorage.setItem("students", JSON.stringify([
    { name: "Aarav Sharma", attendance: {} },
    { name: "Priya Verma", attendance: {} },
    { name: "Rohit Kumar", attendance: {} },
    { name: "Sneha Patel", attendance: {} },
    { name: "Ananya Singh", attendance: {} }
  ]));
  localStorage.setItem("initialized", "true");
}

let students = JSON.parse(localStorage.getItem("students")) || [];

// LOGIN FUNCTION
function login() {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("dashboard").classList.remove("hidden");
  render();
}

function logout() {
  location.reload();
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(sec =>
    sec.classList.add("hidden")
  );
  document.getElementById(id).classList.remove("hidden");
}

function addStudent() {
  if (studentName.value.trim()) {
    students.push({ name: studentName.value, attendance: {} });
    localStorage.setItem("students", JSON.stringify(students));
    studentName.value = "";
    render();
  }
}

function render() {
  studentList.innerHTML = students.map(s => `<li>${s.name}</li>`).join("");
  studentCount.innerText = students.length;

  attTable.innerHTML = students.map((s, i) => `
    <tr>
      <td>${s.name}</td>
      <td>
        <button class="btn" onclick="mark(${i},'P')">Present</button>
        <button class="btn" onclick="mark(${i},'A')">Absent</button>
      </td>
    </tr>
  `).join("");
}

function mark(i, status) {
  const date = attDate.value;
  if (!date) {
    alert("Select date first");
    return;
  }
  students[i].attendance[date] = status;
  localStorage.setItem("students", JSON.stringify(students));
}
