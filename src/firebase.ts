import { initializeApp, FirebaseOptions } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyCqtmklDpRfeBpjgXt_YTJKbQ21TxOcwGo",
  authDomain: "english-stefanteaches-eu.firebaseapp.com",
  projectId: "english-stefanteaches-eu",
  storageBucket: "english-stefanteaches-eu.firebasestorage.app",
  messagingSenderId: "490290944895",
  appId: "1:490290944895:web:7b7fb3186188f83264184a",
  measurementId: "G-9GJS58PB9M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export services
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);