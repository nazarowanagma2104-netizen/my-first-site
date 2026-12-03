const button = document.getElementById("magic-button");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Меня зовут Нагма, и я учусь программировать!";
    message.style.color = "brown";
});