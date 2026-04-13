import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "authexamnotes-d2b8b.firebaseapp.com",
  projectId: "authexamnotes-d2b8b",
  storageBucket: "authexamnotes-d2b8b.firebasestorage.app",
  messagingSenderId: "813230476014",
  appId: "1:813230476014:web:b8cbe07f674787b18481ff"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };