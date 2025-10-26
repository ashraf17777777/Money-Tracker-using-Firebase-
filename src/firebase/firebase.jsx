import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC9j_WkgMjc7dtb-h5VMv6rlAinx5v7cX0",
  authDomain: "fir-1st-project-106fa.firebaseapp.com",
  projectId: "fir-1st-project-106fa",
  storageBucket: "fir-1st-project-106fa.appspot.com", // Fixed typo in storageBucket
  messagingSenderId: "427550585814",
  appId: "1:427550585814:web:46d9b341c0bffe3a616a77",
  measurementId: "G-K8JW8KECH0",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
