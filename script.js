
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

async function loadStudents() {
    const response = await fetch("/students");
    const students = await response.json();

    studentList.innerHTML = "";

    students.forEach(student => {
        studentList.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.address}</td>
                <td>${student.phone_no}</td>
                <td>${student.marks}</td>
                <td>
                    <button class="edit" onclick="editStudent('${student._id}')">Edit</button>
                    <button class="delete" onclick="deleteStudent('${student._id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

// CREATE and UPDATE
form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("studentId").value;

    const student = {
        name: document.getElementById("name").value,
        address: document.getElementById("address").value,
        phone_no: document.getElementById("phone_no").value,
        marks: Number(document.getElementById("marks").value)
    };

    if (id) {
        await fetch(`/students/${id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(student)
        });
    } else {
        await fetch("/students", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(student)
        });
    }

    form.reset();
    document.getElementById("studentId").value = "";
    document.getElementById("submitBtn").textContent = "Add Student";

    loadStudents();
});

// EDIT
async function editStudent(id) {
    const response = await fetch("/students");
    const students = await response.json();

    const student = students.find(s => s._id === id);

    document.getElementById("studentId").value = student._id;
    document.getElementById("name").value = student.name;
    document.getElementById("address").value = student.address;
    document.getElementById("phone_no").value = student.phone_no;
    document.getElementById("marks").value = student.marks;

    document.getElementById("submitBtn").textContent = "Update Student";
}

// DELETE
async function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        await fetch(`/students/${id}`, {
            method: "DELETE"
        });

        loadStudents();
    }
}

// Display records when page loads
loadStudents();
