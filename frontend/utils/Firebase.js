import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY || "AIzaSyBSPJnWhfUtmFnKFxQohLLFOaOaa-05_24",
  authDomain: "loginonecart-7ddbb.firebaseapp.com",
  projectId: "loginonecart-7ddbb",
  storageBucket: "loginonecart-7ddbb.firebasestorage.app",
  messagingSenderId: "1010679117710",
  appId: "1:1010679117710:web:a6e6316067b3f2233e96df",
  measurementId: "G-J8LNZ7KW4B"
};

let auth = null;
let provider = null;

const activeApiKey = firebaseConfig.apiKey;

if (activeApiKey) {
  try {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
} else {
  console.warn("VITE_FIREBASE_APIKEY is not set. Google Auth is disabled.");
}

export const getGoogleAuthErrorMessage = (error) => {
  const code = error?.code || "";
  if (code === "auth/popup-blocked" || error?.message?.includes("popup-blocked")) {
    return "Popup blocked! Please allow popups for this site in your browser settings.";
  }
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return "Google sign-in popup was closed. Please try again.";
  }
  if (code === "auth/unauthorized-domain") {
    return `Domain "${window.location.hostname}" is not authorized in Firebase Auth. Open via http://localhost:5173 or add this domain in Firebase Console.`;
  }
  if (code === "auth/network-request-failed") {
    return "Network error during Google sign-in. Please check your internet connection.";
  }
  if (code === "auth/api-key-not-valid.-please-pass-a-valid-api-key.") {
    return "Invalid Firebase API key. Please check VITE_FIREBASE_APIKEY in .env.";
  }
  return error?.response?.data?.message || error?.message || "Google Login Failed";
};

export const signInWithGoogle = async () => {
  if (!auth || !provider) {
    throw new Error("Google Login is not configured (missing VITE_FIREBASE_APIKEY in .env)");
  }
  const response = await signInWithPopup(auth, provider);
  const user = response.user;
  const email = user.email;
  const name = user.displayName || email?.split("@")[0] || "User";
  return { name, email };
};

export { auth, provider };


