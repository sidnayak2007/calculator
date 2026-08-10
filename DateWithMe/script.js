// ======================================
// Date With Me ❤️
// script.js
// ======================================

// ---------- Elements ----------

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const heartsContainer = document.querySelector(".hearts");

// ---------- Messages ----------

const messages = [
    "Are you sure? 🥺",
    "Think again... ❤️",
    "I'll let you choose the place ☕",
    "I'll buy you dessert 🍰",
    "We'll make amazing memories 📸",
    "Pretty please? 🌹",
    "Come onnn 😭",
    "You're making this difficult 😂",
    "This button is getting scared...",
    "I know you want to 😏"
];

// ---------- Variables ----------

let clickCount = 0;
let yesScale = 1;
let noScale = 1;

// ======================================
// Floating Hearts
// ======================================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-40px";

    heart.style.fontSize = (18 + Math.random() * 28) + "px";
    heart.style.opacity = Math.random() * 0.8 + 0.2;

    heart.style.pointerEvents = "none";

    heart.style.animation = `float ${4 + Math.random() * 4}s linear forwards`;

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 250);

// ======================================
// Inject Heart Animation
// ======================================

const style = document.createElement("style");

style.innerHTML = `

@keyframes float{

0%{
transform:translateY(0) rotate(0deg);
opacity:0;
}

20%{
opacity:1;
}

100%{
transform:translateY(-120vh) rotate(360deg);
opacity:0;
}

}

`;

document.head.appendChild(style);

// ======================================
// NO Button Logic
// ======================================

noBtn.addEventListener("click", () => {

    message.textContent =
        messages[Math.min(clickCount, messages.length - 1)];

    yesScale += 0.18;
    noScale -= 0.12;

    yesBtn.style.transform = `scale(${yesScale})`;

    noBtn.style.transform = `scale(${Math.max(noScale, 0.15)})`;

    // Random movement

    const x = Math.random() * 220 - 110;
    const y = Math.random() * 120 - 60;

    noBtn.style.position = "relative";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    clickCount++;

    if (noScale <= 0.15) {

        noBtn.style.display = "none";

        message.textContent = "Looks like destiny made the decision ❤️";

    }

});

// ======================================
// YES Button
// ======================================

yesBtn.addEventListener("click", () => {

    yesBtn.disabled = true;
    noBtn.disabled = true;

    message.textContent = "YAYYYYY!! ❤️";

    yesBtn.innerHTML = "❤️";

    // Heart burst

    for (let i = 0; i < 120; i++) {

        setTimeout(createHeart, i * 10);

    }

    // Fade page

    document.body.style.transition = "opacity 1.5s ease";

    setTimeout(() => {

        document.body.style.opacity = "0";

    }, 700);

    // Redirect

    setTimeout(() => {

        window.location.href = "planner.html";

    }, 1800);

});

// ======================================
// Browser Tab Title
// ======================================

const originalTitle = document.title;

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        document.title = "Come back 🥺❤️";

    } else {

        document.title = originalTitle;

    }

});

// ======================================
// Welcome Animation
// ======================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 1s ease";

        document.body.style.opacity = "1";

    }, 100);

});
