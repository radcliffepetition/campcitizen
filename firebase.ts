
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD4bDMS9X_HqSDa-2qVTZKNNsXVVA1A1A4",
  authDomain: "gggg-2095f.firebaseapp.com",
  projectId: "gggg-2095f",
  storageBucket: "gggg-2095f.firebasestorage.app",
  messagingSenderId: "1047765928516",
  appId: "1:1047765928516:web:6fe090e104b7bf735a8a11",
  measurementId: "G-HYZ2GQZ0GW"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
// Force account selection to prevent "silent" failures with stale sessions
googleProvider.setCustomParameters({
  prompt: 'select_account'
});
