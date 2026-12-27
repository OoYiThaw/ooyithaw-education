
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQ7k9WDF4NXBEMVQjjDbFAV6Z2AAd_Kng",
  authDomain: "oo-yi-thaw---pro.firebaseapp.com",
  projectId: "oo-yi-thaw---pro",
  storageBucket: "oo-yi-thaw---pro.firebasestorage.app",
  messagingSenderId: "780027727830",
  appId: "1:780027727830:web:1c4e83eaba9d9d27d11e77",
  measurementId: "G-PCMCB9NYHY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
