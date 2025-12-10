function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "adil") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
    } else {
        alert("Invalid login!");
    }
}

function logout() {
    location.reload();
}

let students = [
    { name: "TALHA", roll: "101", class: "10th" },
    { name: "RIZWAN", roll: "102", class: "10th" },
    { name: "Hamza", roll: "103", class: "11th" },
    { name: "FARHAN", roll: "104", class: "12th" },
    { name: "AHMED", roll: "105", class: "1th" },
];

document.getElementById("totalCount").innerText = students.length;

let present = JSON.parse(localStorage.getItem("present")) || [];
let absent = JSON.parse(localStorage.getItem("absent")) || [];

updateCounts();

let currentStudent = null;

function searchStudent() {
    let value = document.getElementById("searchInput").value.toLowerCase();

    currentStudent = students.find(s =>
        s.roll.toLowerCase().includes(value) ||
        s.name.toLowerCase().includes(value)
    );

    if (currentStudent) {
        document.getElementById("studentCard").style.display = "block";
        document.getElementById("notFound").style.display = "none";

        document.getElementById("sName").innerText = currentStudent.name;
        document.getElementById("sRoll").innerText = currentStudent.roll;
        document.getElementById("sClass").innerText = currentStudent.class;
    } else {
        document.getElementById("studentCard").style.display = "none";

        if (value !== "") {
            document.getElementById("notFound").style.display = "block";
        } else {
            document.getElementById("notFound").style.display = "none";
        }
    }
}

function markAttendance(type) {
    if (!currentStudent) return;

    if (type === "present") {
        if (!present.includes(currentStudent.roll)) {
            present.push(currentStudent.roll);
            localStorage.setItem("present", JSON.stringify(present));
        }
    }

    if (type === "absent") {
        if (!absent.includes(currentStudent.roll)) {
            absent.push(currentStudent.roll);
            localStorage.setItem("absent", JSON.stringify(absent));
        }
    }

    updateCounts();
    alert("Attendance marked!");
}

function updateCounts() {
    document.getElementById("presentCount").innerText = present.length;
    document.getElementById("absentCount").innerText = absent.length;
}