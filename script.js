const form = document.getElementById("loginForm")
const password = document.getElementById("password")
const toggle = document.getElementById("toggle")

toggle.addEventListener("click", () => {
    const hidden = password.type === "password";
    password.type = hidden ? "text" : "password";
    toggle.textContent = hidden ? "hide" : "show";
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("You are Welcome")
});