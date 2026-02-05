// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD53yuxeuDbzSjkGmA-KagBjcFrKSd3QuI",
  authDomain: "cinebook-272a1.firebaseapp.com",
  projectId: "cinebook-272a1",
  storageBucket: "cinebook-272a1.firebasestorage.app",
  messagingSenderId: "244810750678",
  appId: "1:244810750678:web:00fe03aaf9c8a7b1364777",
  measurementId: "G-GJSVFK98D0",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
