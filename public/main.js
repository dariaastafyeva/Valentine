"use strict";
// @ts-ignore
// import confetti from "canvas-confetti";
const confetti = window.confetti;
const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const buttons = document.querySelector(".buttons");
const reaction = document.getElementById("reaction");
const SAFE_DISTANCE = 400; // расстояние для увеличения "Да"
const NO_MOVE_DISTANCE = 40; // расстояние до мыши для убегания "Нет"
document.addEventListener("mousemove", (e) => {
    const containerRect = buttons.getBoundingClientRect();
    const containerCenterX = containerRect.left + containerRect.width / 2;
    const containerCenterY = containerRect.top + containerRect.height / 2;
    // Расстояние до центра контейнера для увеличения "Да"
    const distanceToContainer = Math.hypot(e.clientX - containerCenterX, e.clientY - containerCenterY);
    if (distanceToContainer < SAFE_DISTANCE) {
        yesBtn.classList.add("big");
    }
    else {
        yesBtn.classList.remove("big");
    }
    // Расстояние до кнопки "Нет" для убегания
    const noRect = noBtn.getBoundingClientRect();
    const noCenterX = noRect.left + noRect.width / 2;
    const noCenterY = noRect.top + noRect.height / 2;
    const distanceToNo = Math.hypot(e.clientX - noCenterX, e.clientY - noCenterY);
    if (distanceToNo < NO_MOVE_DISTANCE) {
        moveNoButton();
    }
});
function moveNoButton() {
    const containerRect = buttons.getBoundingClientRect();
    const x = Math.random() * (containerRect.width - noBtn.offsetWidth);
    const y = Math.random() * (containerRect.height - noBtn.offsetHeight);
    // noBtn.style.left = `${x}px`;
    // noBtn.style.top = `${y}px`;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
function heartConfetti() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;
    (function frame() {
        confetti({
            particleCount: 4,
            angle: 90,
            spread: 360,
            startVelocity: 30,
            gravity: 0.6,
            shapes: ["heart"],
            scalar: 1.2,
            origin: {
                x: Math.random(),
                y: -0.1,
            },
        });
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}
yesBtn.addEventListener("click", () => {
    const duration = 5000; // 5 секунд
    const animationEnd = Date.now() + duration;
    const defaults = {
        shapes: ["heart"],
        gravity: 0.3,
        ticks: 200, // чем больше — тем дольше падает
        scalar: 0.8,
        startVelocity: 30,
    };
    const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
            clearInterval(interval);
            return;
        }
        const particleCount = 5 + Math.random() * 5; // небольшие партии
        // случайная точка по ширине и высоте экрана
        confetti({
            ...defaults,
            particleCount,
            origin: {
                x: Math.random(),
                y: Math.random() * 0.8, // сверху до почти низа
            },
        });
    }, 250); // каждые 0.25 секунды создаём новые частицы
    buttons.classList.add("hidden");
    reaction.classList.remove("hidden");
});
