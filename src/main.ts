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

ui.pushPrompt(new Prompt(5, 5));

ui.events.on('answerGiven', ({ answer }) => {
    if (answer === '') {
        ui.respondToUser('not-a-number');
        return;
    }
    const currentPromptEl = ui.getCurrentPromptElement();
    if (currentPromptEl === null)
        throw new Error("Bug.");

    const isCorrect = answer === currentPromptEl.prompt.expectedAnswer.toString();
    ui.respondToUser(isCorrect ? 'correct' : 'incorrect');
});