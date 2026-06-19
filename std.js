let students = [];

function addStudent() {

    let name = document.getElementById("studentName").value;

    if (name == "") {
        alert("First Enter Student Name");
        return;
    }

    let student = {
        name: name,
        present: 0,
        absent: 0
    };

    students.push(student);

    document.getElementById("studentName").value = "";

    displayStudents();
}

function displayStudents() {

    let output = "";

    for (let i = 0; i < students.length; i++) {

        let total = students[i].present + students[i].absent;

        let percentage = 0;

        if (total > 0) {
            percentage = (students[i].present / total) * 100;
        }

        output +=
        "<div class='card'>" +

        "<h2>" + students[i].name + "</h2>" +

        "<p>Present : " + students[i].present + "</p>" +

        "<p>Absent : " + students[i].absent + "</p>" +

        "<p>Attendance : " + percentage.toFixed(0) + "%</p>" +

        "<button onclick='markPresent(" + i + ")'>Present</button>" +

        "<button onclick='markAbsent(" + i + ")'>Absent</button>" +

        "<button onclick='deleteStudent(" + i + ")'>Delete</button>" +

        "</div>";
    }

    document.getElementById("studentList").innerHTML = output;
    
}

function markPresent(index) {

    students[index].present++;

    displayStudents();
}

function markAbsent(index) {

    students[index].absent++;

    displayStudents();
}

function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}

function searchStudent() {

    let searchValue =
    document.getElementById("search").value.toLowerCase();

    let cards =
    document.getElementsByClassName("card");

    for (let i = 0; i < students.length; i++) {

        let studentName =
        students[i].name.toLowerCase();

        if (studentName.includes(searchValue)) {

            cards[i].style.display = "block";

        } else {

            cards[i].style.display = "none";
        }
    }
}