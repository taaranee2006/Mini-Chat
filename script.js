let token = localStorage.getItem("token");

// ---------- REGISTER ----------
function register() {
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        window.location.href = "login.html";
    });
}

// ---------- LOGIN ----------
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.text())
    .then(tokenValue => {
        localStorage.setItem("token", tokenValue);
        window.location.href = "chat.html";
    });
}

// ---------- SEND MESSAGE ----------
function sendMessage() {
    const receiver = document.getElementById("receiver").value;
    const content = document.getElementById("message").value;

    fetch("/chat/send", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ receiver, content })
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        loadMessages();
    });
}

// ---------- LOAD MESSAGES ----------
function loadMessages() {
    fetch("/chat/messages", {
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(res => res.json())
    .then(messages => {
        let box = document.getElementById("chatBox");
        box.innerHTML = "";

        messages.forEach(m => {
            box.innerHTML += `<p><b>${m.sender.username}</b>: ${m.content}</p>`;
        });
    });
}