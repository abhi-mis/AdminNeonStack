import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXxwu2ozq70zcIQ-smQZ7K-OOWA24u5vs",
  authDomain: "neonstack-2b5c5.firebaseapp.com",
  projectId: "neonstack-2b5c5",
  storageBucket: "neonstack-2b5c5.firebasestorage.app",
  messagingSenderId: "170448610621",
  appId: "1:170448610621:web:289e4db7f4101b3761d154"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
