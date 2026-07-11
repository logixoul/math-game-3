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
});