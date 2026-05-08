import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBh-xz9bQ7m3h6KoasWMkw1v8DsKyBIdUs",
  authDomain: "petualoka.firebaseapp.com",
  projectId: "petualoka",
  storageBucket: "petualoka.firebasestorage.app",
  messagingSenderId: "586878483162",
  appId: "1:586878483162:web:4a95c7d18902e1279403e3",
  measurementId: "G-BBGK75BY3B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();