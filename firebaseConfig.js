import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyARnK18lBak00wQUITb3KKEKXrqiWw7X6Y",
  authDomain: "monappfirebase-e0ff5.firebaseapp.com",
  projectId: "monappfirebase-e0ff5",
  storageBucket: "monappfirebase-e0ff5.firebasestorage.app",
  messagingSenderId: "457014953090",
  appId: "1:457014953090:web:9c687c281d753c6252e09b",
  measurementId: "G-Z5WRT3Y72D"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
