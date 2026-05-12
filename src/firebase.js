// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDHTt1-zQ7a_CymeMUtHRiqZ4agddZC0X8",
  authDomain: "food-syn.firebaseapp.com",
  projectId: "food-syn",
  storageBucket: "food-syn.firebasestorage.app",
  messagingSenderId: "163217412526",
  appId: "1:163217412526:web:2539c7366da8464e21b83f",
  measurementId: "G-D2PEBR69TV"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { db, auth, analytics };
