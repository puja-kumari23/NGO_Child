import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAxl-5RIxGuKSbNl17soTg4JSq7esJvG0Y",
  authDomain: "childcare-d39bb.firebaseapp.com",
  projectId: "childcare-d39bb",
  storageBucket: "childcare-d39bb.firebasestorage.app",
  messagingSenderId: "755684331137",
  appId: "1:755684331137:web:8e5b41681cb241efb44780",
  measurementId: "G-RGCRQSTTJP"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

// Google login provider
export const googleProvider = new GoogleAuthProvider();
