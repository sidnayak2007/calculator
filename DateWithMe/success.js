// ======================================
// SUCCESS PAGE
// ======================================

const movieScene = document.getElementById("movieScene");
const movieText = document.getElementById("movieText");
const summaryCard = document.getElementById("summaryCard");

// Hide summary initially
summaryCard.style.display = "none";

// ======================================
// Movie Messages
// ======================================

const messages = [

    "Hey...",

    "I know this is just a small website.",

    "But I had a lot of fun making it.",

    "I honestly wasn't sure what your answer would be.",

    "Until I saw you choose...",

    "Yes.",

    "That genuinely made me smile.",

    "Thank you ❤️"

];

let currentMessage = 0;

// ======================================
// Word-by-word Animation
// ======================================
function showMessage(text){

    return new Promise(resolve=>{

        movieText.innerHTML="";

        const words=text.split(" ");

        let index=0;

        const interval=setInterval(()=>{

            movieText.innerHTML += words[index]+" ";

            index++;

            if(index>=words.length){

                clearInterval(interval);

                if(text === '"Yes."'){

                    movieText.style.fontSize="110px";
                    movieText.style.fontWeight="700";
                    movieText.style.color="#ff4d88";

                }else{

                    movieText.style.fontSize="";
                    movieText.style.fontWeight="";
                    movieText.style.color="white";

                }

                setTimeout(resolve,2200);

            }

        },220);

    });

}

// ======================================
// Play Scene
// ======================================

async function playMovie(){

    for(const text of messages){

        movieText.style.opacity=0;

        await sleep(500);

        movieText.style.opacity=1;

        await showMessage(text);

        movieText.style.opacity=0;

        await sleep(700);

    }

movieText.style.opacity = 0;

await sleep(800);

movieText.style.fontSize = "90px";
movieText.style.color = "#ff4d88";
movieText.textContent = "❤️";
movieText.style.opacity = 1;

await sleep(2000);

movieText.style.opacity = 0;

await sleep(1200);

revealSummary();
}

// ======================================
// Summary Reveal
// ======================================

function revealSummary(){

    movieScene.style.opacity="0";

    setTimeout(()=>{

        movieScene.style.display="none";

        summaryCard.style.display="block";

        summaryCard.style.opacity="0";

        summaryCard.style.transform="translateY(50px)";

        loadSummary();

        requestAnimationFrame(()=>{

            summaryCard.style.transition="1s";

            summaryCard.style.opacity="1";

            summaryCard.style.transform="translateY(0)";

        });

    },1200);

}

// ======================================
// Helper
// ======================================

function sleep(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

window.onload=playMovie;
// ======================================
// LOAD SUMMARY
// ======================================

function loadSummary() {

    const date = localStorage.getItem("date");
    const time = localStorage.getItem("time");
    const place = localStorage.getItem("place");
    const note = localStorage.getItem("note");

    const activities = JSON.parse(
        localStorage.getItem("activities")
    ) || [];

    document.getElementById("dateText").textContent =
        formatDate(date);

    document.getElementById("timeText").textContent =
        time || "Not Selected";

    document.getElementById("placeText").textContent =
        place || "Surprise ❤️";

    document.getElementById("activitiesText").textContent =
        activities.length
            ? activities.join(", ")
            : "We'll decide together ❤️";

    typeLetter(
        note && note.trim() !== ""
            ? note
            : "I can't wait to see you ❤️"
    );

    startCountdown(date, time);

    animateSummary();

}

// ======================================
// FORMAT DATE
// ======================================

function formatDate(dateString){

    if(!dateString) return "-";

    return new Date(dateString).toLocaleDateString(

        "en-IN",

        {

            weekday:"long",

            day:"numeric",

            month:"long",

            year:"numeric"

        }

    );

}

// ======================================
// LOVE LETTER
// ======================================

function typeLetter(text){

    const note = document.getElementById("noteText");

    note.textContent="";

    let i=0;

    const interval=setInterval(()=>{

        note.textContent += text.charAt(i);

        i++;

        if(i>=text.length){

            clearInterval(interval);

        }

    },30);

}

// ======================================
// COUNTDOWN
// ======================================

function startCountdown(date,time){

    const countdown =
        document.getElementById("countdown");

    if(!date){

        countdown.innerHTML="See you soon ❤️";

        return;

    }

    function update(){

        const target =
            new Date(date+"T"+(time||"00:00"));

        const now =
            new Date();

        const diff =
            target-now;

        if(diff<=0){

            countdown.innerHTML="Today's the day ❤️";

            return;

        }

        const days =
            Math.floor(diff/86400000);

        const hours =
            Math.floor(diff%86400000/3600000);

        const mins =
            Math.floor(diff%3600000/60000);

        const secs =
            Math.floor(diff%60000/1000);

        countdown.innerHTML=

        `
        <strong>${days}</strong>d
        <strong>${hours}</strong>h
        <strong>${mins}</strong>m
        <strong>${secs}</strong>s
        `;

    }

    update();

    setInterval(update,1000);

}

// ======================================
// SUMMARY ANIMATION
// ======================================

function animateSummary(){

    const items=document.querySelectorAll(

        ".date-ticket, .love-letter, .countdown-card, .ending-message"

    );

    items.forEach(item=>{

        item.style.opacity=0;

        item.style.transform="translateY(40px)";

    });

    items.forEach((item,index)=>{

        setTimeout(()=>{

            item.style.transition=".8s";

            item.style.opacity=1;

            item.style.transform="translateY(0)";

        },index*350);

    });

}

// ======================================
// Restart Experience
// ======================================

const restartBtn = document.getElementById("restartBtn");

if (restartBtn) {

    restartBtn.addEventListener("click", async () => {

        restartBtn.disabled = true;

        restartBtn.textContent = "❤️ Restarting...";

        // Create fade overlay
        const overlay = document.createElement("div");

        overlay.id = "restartOverlay";

        overlay.innerHTML = `
            <div class="restart-content">
                <div class="restart-heart">❤️</div>
                <h2>Let's do that again...</h2>
            </div>
        `;

        document.body.appendChild(overlay);

        // Fade in
        requestAnimationFrame(() => {
            overlay.style.opacity = "1";
        });

        // Wait
        await new Promise(resolve => setTimeout(resolve, 2500));

        // Clear saved data
        localStorage.clear();

        // Fade body
        document.body.style.transition = "opacity .8s ease";
        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "index.html";

        }, 800);

    });

}