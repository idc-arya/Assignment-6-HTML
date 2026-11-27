let studentList = [];

const tableBody = document.getElementById("studentTableBody");
const addForm = document.getElementById("studentForm");
const searchBox = document.getElementById("search");
const alertText = document.getElementById("statusMessage");

function displayStudents(records) {
  tableBody.innerHTML = "";

  if (records.length === 0) {
    tableBody.innerHTML = "<tr><td colspan='6' style='text-align:center;'>No students found.</td></tr>";
    return;
  }

  for (let i = 0; i < records.length; i++) {
    let s = records[i];
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.email}</td>
      <td>${s.course}</td>
      <td>${s.age}</td>
      <td>
        <button type="button" class="btn-delete" onclick="removeStudent(${s.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  }
}

function showNotification(text, colorClass) {
  alertText.textContent = text;
  alertText.className = "status-msg " + colorClass;
  setTimeout(function () {
    alertText.textContent = "";
    alertText.className = "status-msg";
  }, 2000);
}

addForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let studentName = document.getElementById("name").value.trim();
  let studentEmail = document.getElementById("email").value.trim();
  let studentCourse = document.getElementById("course").value.trim();
  let studentAge = document.getElementById("age").value.trim();

  if (!studentName || !studentEmail || !studentCourse || !studentAge) {
    alert("Please fill in all details.");
    return;
  }

  let nextId = 1;
  if (studentList.length > 0) {
    nextId = studentList[studentList.length - 1].id + 1;
  }

  let newEntry = {
    id: nextId,
    name: studentName,
    email: studentEmail,
    course: studentCourse,
    age: Number(studentAge)
  };

  studentList.push(newEntry);
  displayStudents(studentList);
  addForm.reset();
  showNotification("Student added successfully!", "success-msg");
});

function removeStudent(studentId) {
  let confirmDelete = confirm("Are you sure you want to delete this student?");
  if (!confirmDelete) return;

  studentList = studentList.filter(function (item) {
    return item.id !== studentId;
  });

  displayStudents(studentList);
  showNotification("Student deleted successfully!", "error-msg");
}

searchBox.addEventListener("input", function (e) {
  let query = e.target.value.toLowerCase().trim();
  let matched = studentList.filter(function (student) {
    return (
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
    );
  });
  displayStudents(matched);
});

displayStudents(studentList);
