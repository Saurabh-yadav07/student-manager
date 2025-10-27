const crudcrudURL = "https://crudcrud.com/api/ac8ef8dff79d49fd91e66ff64edd364e";
const studentForm = document.getElementById("student-form");
const totalStudentSpan = document.getElementById("total-student");
const studentList = document.getElementById("student-list").querySelector("ul");

let totalStudents = 0;

// Update total student count on UI
function updateTotalCount() {
  totalStudentSpan.textContent = totalStudents;
}

// Create <li> element with edit + delete buttons
function createStudentItem(student) {
  const li = document.createElement("li");
  li.textContent = `${student.name} - ${student.mobile} - ${student.address} `;

  const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  editButton.style.marginLeft = "8px";

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.style.marginLeft = "5px";

  // Delete button handler
  deleteButton.addEventListener("click", () => {
    axios
      .delete(`${crudcrudURL}/students/${student._id}`)
      .then(() => {
        li.remove();
        totalStudents--;
        updateTotalCount();
      })
      .catch((err) => console.error("Error deleting student:", err));
  });

  //  Edit button handler — delete old, refill form
  editButton.addEventListener("click", () => {
    document.getElementById("name").value = student.name;
    document.getElementById("mobile").value = student.mobile;
    document.getElementById("address").value = student.address;

    axios
      .delete(`${crudcrudURL}/students/${student._id}`)
      .then(() => {
        li.remove();
        totalStudents--;
        updateTotalCount();
      })
      .catch((err) => console.error("Error deleting (for edit):", err));
  });

  li.appendChild(editButton);
  li.appendChild(deleteButton);

  return li;
}

// Handle form submission
studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const address = document.getElementById("address").value.trim();

  if (!name || !mobile || !address) {
    alert("Please fill all fields!");
    return;
  }

  const newStudent = { name, mobile, address };

  axios
    .post(`${crudcrudURL}/students`, newStudent)
    .then((response) => {
      const savedStudent = response.data;
      const li = createStudentItem(savedStudent);
      studentList.appendChild(li);
      totalStudents++;
      updateTotalCount();
      studentForm.reset();
    })
    .catch((error) => {
      console.error("Error saving student:", error);
    });
});

//Load existing students on page load
window.addEventListener("DOMContentLoaded", () => {
  axios
    .get(`${crudcrudURL}/students`)
    .then((response) => {
      const students = response.data;
      totalStudents = students.length;
      updateTotalCount();

      studentList.innerHTML = ""; // clear old
      students.forEach((student) => {
        const li = createStudentItem(student);
        studentList.appendChild(li);
      });
    })
    .catch((error) => {
      console.error("Error fetching students:", error);
    });
});
