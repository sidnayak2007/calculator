// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";
// Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCzLjsE1DrDFo1hXpI39zt1bVAhpLqSxYI",
  authDomain: "date-with-me-3061b.firebaseapp.com",
  projectId: "date-with-me-3061b",
  storageBucket: "date-with-me-3061b.firebasestorage.app",
  messagingSenderId: "130696442355",
  appId: "1:130696442355:web:25e16dc01fdc369a67e286",
  measurementId: "G-CC5T3MFEZ4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

// Export Firestore functions
export {

    db,

    collection,

    addDoc,

    serverTimestamp,

    getDocs,

    query,

    orderBy

};