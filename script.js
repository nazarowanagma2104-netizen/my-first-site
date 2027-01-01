const myName = "Нагма";
let myAge = 19;
console.log(myName);
console.log(myAge);

myAge = 20;
console.log(myAge);


const button = document.getElementById("magic-button");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Меня зовут " + myName + ", мне " + myAge + " " + getYearWord(myAge);
    message.style.color = "red";
});


if (myAge >= 18) {
    console.log("Совершеннолетняя");
} else {
    console.log("Несовершеннолетняя");
}

// let yearWord;
// const lastDigit = myAge % 10;
// if (myAge >= 11 && myAge <= 14) {
//     yearWord = "лет";
// } else if (lastDigit === 1) {
//     yearWord = "год";
// } else if (lastDigit >= 2 && lastDigit <= 4) {
//     yearWord = "года";
// } else {
//     yearWord = "лет";
// }

// console.log("Мне " + myAge + " " + yearWord);
// console.log("Меня зовут " + myName + ", мне " + myAge + " " + yearWord);

function sayHello() {
    console.log("Привет!");
}

sayHello();
sayHello();

function double(number) {
    return number * 2;
}

console.log(double(5));
console.log(double(21));

function getYearWord(age) {
    const lastDigit = age % 10;

    if (age >= 11 && age <= 14) {
        return "лет"
    } else if (lastDigit === 1) {
        return "год";
    } else if (lastDigit >= 2 && lastDigit <= 4) {
        return "года";
    } else {
        return "лет";
    }
}
console.log(getYearWord(21));
console.log(getYearWord(22));
console.log(getYearWord(25));
console.log(getYearWord(12));

const hobbies = ["Танцы", "Чтение книг", "Вкусно поесть"];

console.log(hobbies[0]);
console.log(hobbies[2]);
console.log(hobbies.length);

hobbies.push("Программирование", "Выходить на природу", "Вкусно готовить");
console.log(hobbies.length);

for (const hobby of hobbies) {
    console.log(hobby);
}

const hobbyList = document.getElementById("hobby-list");

for (const hobby of hobbies) {
    const item = document.createElement("li");
    item.textContent = hobby;
    hobbyList.appendChild(item);
}
const me = {
    name: "Нагма",
    age: 19,
    university: "БГУИР",
    isLearning: true
};
console.log(me.name);
console.log(me.university);

me.age = 20;
me.city = "Минск";
console.log(me);
console.log("Я учусь в " + me.university + ", мне " + me.age + " " + getYearWord(me.age));

const projects = [
    { title: "Страница-визитка", tech: "HTML, CSS", done: true },
    { title: "Кнопка и увлечения", tech: "JavaScript", done: true },
    { title: "Приложение погоды", tech: "JavaScript, API", done: false }
];

console.log(projects[0].title);
console.log(projects.length);

for (const project of projects) {
    console.log(project.title + " (" + project.tech + ")");
}
const projectsBox = document.getElementById("projects");

for (const project of projects) {
    const card = document.createElement("div");
    card.className = "card";

    const status = project.done ? "Готово" : "В процессе";

    card.innerHTML = `
    <h2>${project.title}</h2>
    <p>Технология: ${project.tech}</p>
    <p>Статус: ${status}</p>
    `;
    
    projectsBox.appendChild(card);
}