const form = document.getElementById("registerForm");
const message = document.getElementById("message");

// If already logged in, go to dashboard
if (localStorage.getItem("loggedIn") === "true") {
    window.location.href = "dashboard.html";
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        message.style.color = "red";
        message.textContent = "Email is already registered.";
        return;
    }

    const newUser = {
        id: Date.now(),
        fullname,
        email,
        password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    message.style.color = "green";
    message.textContent = "Registration successful! Redirecting...";

    form.reset();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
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