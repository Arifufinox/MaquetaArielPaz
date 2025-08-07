// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA42zjNZ0ORs30SvqO652V4rsFFx7ygT4E",
  authDomain: "maquetarielpaz.firebaseapp.com",
  projectId: "maquetarielpaz",
  storageBucket: "maquetarielpaz.firebasestorage.app",
  messagingSenderId: "170694942771",
  appId: "1:170694942771:web:3e43a2523287054bae0346",
  measurementId: "G-HHRT6H6K38"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);