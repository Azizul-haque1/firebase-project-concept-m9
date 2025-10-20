import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAvRPkqoEaH_IDpv0ilk4g6Kox6CvNlRJE",
  authDomain: "fir-fighter-dd9d4.firebaseapp.com",
  projectId: "fir-fighter-dd9d4",
  storageBucket: "fir-fighter-dd9d4.firebasestorage.app",
  messagingSenderId: "405536103523",
  appId: "1:405536103523:web:45d4d47a2bf3a59b0a2c56",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
