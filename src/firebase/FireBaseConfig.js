import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Optional
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBCsVfJWg23Fvid37glkF-y8wPiO8BLkS4",
  authDomain: "olx-clone-app-5cd56.firebaseapp.com",
  projectId: "olx-clone-app-5cd56",
  storageBucket: "olx-clone-app-5cd56.firebasestorage.app",
  messagingSenderId: "930839874094",
  appId: "1:930839874094:web:9abd991ebb023e16d22dbf",
  measurementId: "G-CQ0YE3KQ8Y",
};

const app = initializeApp(firebaseConfig);

// Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Optional
export const analytics = getAnalytics(app);

export default app;