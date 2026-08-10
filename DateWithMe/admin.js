import {
    db,
    collection,
    getDocs,
    query,
    orderBy
} from "./firebase.js";

const PASSWORD = "date123"; // Change this!

const entered = prompt("Enter Admin Password");

if (entered !== PASSWORD) {

    document.body.innerHTML = "<h1 style='font-family:Poppins;text-align:center;margin-top:100px;'>❌ Access Denied</h1>";

    throw new Error("Wrong Password");

}

const responses = document.getElementById("responses");

loadResponses();

async function loadResponses() {

    responses.innerHTML = "<h2>Loading...</h2>";

    const q = query(

        collection(db, "responses"),
        orderBy("submittedAt", "desc")

    );

    const snapshot = await getDocs(q);

    responses.innerHTML = "";

    if (snapshot.empty) {

        responses.innerHTML = "<h2>No Responses Yet ❤️</h2>";

        return;

    }

    snapshot.forEach(doc => {

        const data = doc.data();

        const card = document.createElement("div");

        card.className = "response-card";

        card.innerHTML = `

            <h2>❤️ Someone Said Yes!</h2>

            <p><strong>📅 Date:</strong> ${data.date}</p>

            <p><strong>🕒 Time:</strong> ${data.time}</p>

            <p><strong>📍 Place:</strong> ${data.place}</p>

            <p><strong>✨ Activities:</strong> ${data.activities.join(", ")}</p>

            <p><strong>💌 Note:</strong><br>${data.note || "No note ❤️"}</p>

            <hr>

        `;

        responses.appendChild(card);

    });

}