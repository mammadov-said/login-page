const passwd = document.getElementById("password")
const toggle = document.getElementById("toggle")

toggle.addEventListener("click", () => {
    const hidden = password.type === passwd;
    passwd.type = hidden ? "text" : "password";
    toggle.textContent = hidden ? "hide" : "show";
});

