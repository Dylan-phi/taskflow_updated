const form = document.getElementById("loginForm");
const message = document.getElementById("message");

// Already logged in?
if (localStorage.getItem("loggedIn") === "true") {
    window.location.href = "dashboard.html";
}

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u =>
        u.email === email &&
        u.password === password
    );

    if (!user) {
        message.style.color = "red";
        message.textContent = "Invalid email or password.";
        return;
    }

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));

    message.style.color = "green";
    message.textContent = "Login successful!";

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1000);

});

// Show/Hide Password
document.querySelectorAll(".toggle-password").forEach(icon => {

    icon.addEventListener("click", function () {

        const input = this.previousElementSibling;

        if (input.type === "password") {
            input.type = "text";
            this.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            this.classList.replace("fa-eye-slash", "fa-eye");
        }

    });

});