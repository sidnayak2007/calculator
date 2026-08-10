import {

    db,

    collection,

    addDoc,

    serverTimestamp

} from "./firebase.js";
// =====================================
// Our First Date ❤️
// planner.js
// =====================================

const placeCards = document.querySelectorAll(".place-card");
const activityButtons = document.querySelectorAll(".activity");
const continueBtn = document.getElementById("continueBtn");

let selectedPlace = "";
let selectedActivities = [];

// ================================
// Place Selection
// ================================

placeCards.forEach(card => {

    card.addEventListener("click", () => {

        placeCards.forEach(c => c.classList.remove("selected"));

        card.classList.add("selected");

        selectedPlace = card.dataset.place;

    });

});

// ================================
// Activities
// ================================

activityButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("selected");

        const activity = button.textContent.trim();

        if(selectedActivities.includes(activity)){

            selectedActivities =
                selectedActivities.filter(a => a !== activity);

        }else{

            selectedActivities.push(activity);

        }

    });

});

// ================================
// Continue Button
// ================================

continueBtn.addEventListener("click", async () => {

    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const note = document.getElementById("note").value;

    if (!date) {

        alert("Pick a date ❤️");
        return;

    }

    if (!time) {

        alert("Pick a time ❤️");
        return;

    }

    if (selectedPlace === "") {

        alert("Pick a place ❤️");
        return;

    }

    // Save locally (used by success page)
    localStorage.setItem("date", date);
    localStorage.setItem("time", time);
    localStorage.setItem("place", selectedPlace);
    localStorage.setItem("activities", JSON.stringify(selectedActivities));
    localStorage.setItem("note", note);

    continueBtn.disabled = true;
    continueBtn.innerHTML = "Saving... ❤️";

    try {

        await addDoc(collection(db, "responses"), {

            date: date,
            time: time,
            place: selectedPlace,
            activities: selectedActivities,
            note: note,
            submittedAt: serverTimestamp()

        });

        continueBtn.innerHTML = "Done ❤️";

        setTimeout(() => {

            window.location.href = "success.html";

        }, 800);

    } catch (error) {

        console.error(error);

        alert("Couldn't save your response. Please try again.");

        continueBtn.disabled = false;
        continueBtn.innerHTML = "Continue ❤️";

    }

});