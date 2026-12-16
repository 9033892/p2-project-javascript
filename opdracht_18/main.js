const passwordInput = document.getElementById("pass_w");
const message = document.getElementById("pass");

passwordInput.addEventListener("input", function () {
    if (passwordInput.value.length < 6) {
        message.textContent = "Wachtwoord te kort";
        message.style.color = "red";
    } else {
        message.textContent = "Sterk wachtwoord!";
        message.style.color = "green";
    }
    });