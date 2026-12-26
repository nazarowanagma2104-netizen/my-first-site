const myName = "Нагма";
let myAge = 20;
console.log(myName);
console.log(myAge);

myAge = 21;
console.log(myAge);


const button = document.getElementById("magic-button");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Меня зовут " + myName + ", мне " + myAge + " лет";
    message.style.color = "red";
});

console.log("Меня зовут " + myName + ", мне " + myAge + " год");

if (myAge >= 18) {
    console.log("Совершеннолетняя");
} else {
    console.log("Несовершеннолетняя");
}

let yearWord;
const lastDigit = myAge % 10;

if (lastDigit === 1) {
    yearWord = "год";
} else if (lastDigit >= 2 && lastDigit <= 4) {
    yearWord = "года";
} else {
    yearWord = "лет";
}

console.log("Мне " + myAge + " " + yearWord);