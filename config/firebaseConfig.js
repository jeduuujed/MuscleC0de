// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from 'firebase/auth'; 
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGv6CUo6bCT1KtoTvjE7CFqiFLppxAhlE",
  authDomain: "musclecode-3185c.firebaseapp.com",
  projectId: "musclecode-3185c",
  storageBucket: "musclecode-3185c.firebasestorage.app",
  messagingSenderId: "265749166788",
  appId: "1:265749166788:web:383c6707c7af217f8c2791"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);