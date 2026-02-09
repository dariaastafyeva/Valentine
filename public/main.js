"use strict";
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const question = document.getElementById("question");
if (!yes || !no || !question) {
    throw new Error("Required DOM elements not found");
}
yes.addEventListener("click", () => {
    // дождь из сердечек
    for (let i = 0; i < 80; i++) {
        createHeart();
    }
    // скрываем кнопки
    yes.classList.add("fade-out");
    no.classList.add("fade-out");
    // меняем текст
    question.innerHTML = "Люблю 💘<br>Увидимся в Старике<br>Хинкалыче";
    question.className = "great-vibes-regular";
});
no?.addEventListener("click", () => {
    no.classList.add("fade-out");
});
function createHeart() {
    const heart = document.createElement("img");
    heart.src = "assets/small-heart.png";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-30px";
    heart.style.width = "24px";
    heart.style.pointerEvents = "none";
    console.log("here");
    document.body.appendChild(heart);
    const fall = heart.animate([{ transform: "translateY(0)" }, { transform: `translateY(110vh)` }], {
        duration: 4000 + Math.random() * 2000,
        easing: "ease-in",
    });
    fall.onfinish = () => heart.remove();
}
