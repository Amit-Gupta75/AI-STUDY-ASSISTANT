
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "ai-exam-e6f7c.firebaseapp.com",
  projectId: "ai-exam-e6f7c",
  storageBucket: "ai-exam-e6f7c.firebasestorage.app",
  messagingSenderId: "691512007825",
  appId: "1:691512007825:web:3335ae1e437fabf17a3330"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export { auth, provider }