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

import * as ui from './ui';
import { Prompt } from './Prompt';

let currentPrompt: Prompt | null = null;

function pushPrompt(prompt: Prompt) {
    currentPrompt = prompt;
    ui.pushPrompt(prompt);
}

pushPrompt(new Prompt(3, 4));

ui.events.on('answerGiven', ({ answer }) => {
    if (answer === '') {
        ui.respondToUser('not-a-number');
        return;
    }
    if (currentPrompt === null)
        throw new Error("Bug.");
    const isCorrect = answer === currentPrompt.expectedAnswer.toString();
    ui.respondToUser(isCorrect ? 'correct' : 'incorrect');

    pushPrompt(new Prompt(Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)));
});
/*
ui.events.on('loginBtnClicked', async () => {
    try {
        const userCredential: UserCredential = await signInWithEmailAndPassword(auth, 'user@example.com', 'password');
        console.log('User signed in:', userCredential.user);
        // Fetch prompts from Firestore after successful login
        const promptsSnapshot: QuerySnapshot = await getDocs(collection(db, 'prompts'));
        promptsSnapshot.forEach((doc) => {
            const data = doc.data();
            if (data.num1 !== undefined && data.num2 !== undefined) {
                const prompt = new Prompt(data.num1, data.num2);
                pushPrompt(prompt);
            }
        });
    } catch (error) {
        console.error('Error signing in:', error);
    }
});

ui.events.on('logoutBtnClicked', async () => {
    try {
        await signOut(auth);
        console.log('User signed out');
        // Optionally, clear the UI or reset the state after logout
    } catch (error) {
        console.error('Error signing out:', error);
    }
});*/