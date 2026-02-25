// Register
function register() {
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find(user => user.email === email)) {
        alert("User already exists!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully!");
    window.location = "index.html";
}

// Login
function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid credentials");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location = "dashboard.html";
}

// Logout
function logout() {
    localStorage.removeItem("currentUser");
    window.location = "index.html";
}

// Create Seminar
function createSeminar() {
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let date = document.getElementById("date").value;

    let seminars = JSON.parse(localStorage.getItem("seminars")) || [];

    seminars.push({
        id: Date.now(),
        title,
        description,
        date,
        attendees: []
    });

    localStorage.setItem("seminars", JSON.stringify(seminars));
    alert("Seminar Created!");
    window.location = "dashboard.html";
}

// Load Seminars
function loadSeminars() {
    let seminars = JSON.parse(localStorage.getItem("seminars")) || [];
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location = "index.html";
        return;
    }

    let seminarList = document.getElementById("seminarList");
    seminarList.innerHTML = "";

    seminars.forEach(seminar => {
        seminarList.innerHTML += `
            <div class="seminar">
                <h3>${seminar.title}</h3>
                <p>${seminar.description}</p>
                <p><strong>Date:</strong> ${seminar.date}</p>
                <p><strong>Attendees:</strong> ${seminar.attendees.length}</p>
                <button onclick="registerSeminar(${seminar.id})">Register</button>
            </div>
        `;
    });
}

// Register for Seminar
function registerSeminar(id) {
    let seminars = JSON.parse(localStorage.getItem("seminars"));
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    seminars.forEach(seminar => {
        if (seminar.id === id) {
            if (!seminar.attendees.includes(currentUser.email)) {
                seminar.attendees.push(currentUser.email);
            }
        }
    });

    localStorage.setItem("seminars", JSON.stringify(seminars));
    loadSeminars();
}