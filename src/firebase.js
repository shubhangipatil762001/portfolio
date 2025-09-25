// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAocIonmKXnGxIfQDbY9QGoliz_iQ-lq-4",
  authDomain: "prerana-2f48c.firebaseapp.com",
  databaseURL: "https://prerana-2f48c-default-rtdb.firebaseio.com",
  projectId: "prerana-2f48c",
  storageBucket: "prerana-2f48c.firebasestorage.app",
  messagingSenderId: "297741036929",
  appId: "1:297741036929:web:7eca306ab6ba40c7e5cc80",
  measurementId: "G-35WJK077Y1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export { app, auth, db };


