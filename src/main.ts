import { auth, db } from './firebase';
import { 
  signInWithEmailAndPassword, 
  signOut, 
  UserCredential 
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  getDocs, 
  DocumentReference, 
  QuerySnapshot 
} from 'firebase/firestore';

// ==========================================
// 1. Firebase Auth Examples
// ==========================================

async function loginUser(email: string, pass: string): Promise<void> {
  try {
    const userCredential: UserCredential = await signInWithEmailAndPassword(auth, email, pass);
    console.log("Logged in user:", userCredential.user.uid);
  } catch (error) {
    console.error("Error logging in:", error);
  }
}

async function logoutUser(): Promise<void> {
  try {
    await signOut(auth);
    console.log("User signed out successfully.");
  } catch (error) {
    console.error("Error signing out:", error);
  }
}

// ==========================================
// 2. Firestore Examples
// ==========================================

interface UserProfile {
  name: string;
  role: string;
  createdAt: Date;
}

// Add a document to a collection
async function createProfile(name: string, role: string): Promise<void> {
  try {
    const profileData: UserProfile = {
      name,
      role,
      createdAt: new Date()
    };

    const docRef: DocumentReference = await addDoc(collection(db, "users"), profileData);
    console.log("Document written with ID: ", docRef.id);
  } catch (error) {
    console.error("Error adding document: ", error);
  }
}

// Fetch all documents from a collection
async function fetchProfiles(): Promise<void> {
  try {
    const querySnapshot: QuerySnapshot = await getDocs(collection(db, "users"));
    querySnapshot.forEach((doc) => {
      // doc.data() requires explicit casting if you want type safety on data retrieval
      const data = doc.data() as UserProfile;
      console.log(`${doc.id} => Name: ${data.name}, Role: ${data.role}`);
    });
  } catch (error) {
    console.error("Error fetching documents: ", error);
  }
}