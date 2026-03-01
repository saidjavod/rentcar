import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDnnvue9RAYi4GOJ-1ZG9YWZcw6r6ihbm0",
  authDomain: "project-51142.firebaseapp.com",
  projectId: "project-51142",
  storageBucket: "project-51142.appspot.com",
  messagingSenderId: "659390476180",
  appId: "1:659390476180:web:4a9e6e76031e722f35e981",
  measurementId: "G-2S2TX8DP8R",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
