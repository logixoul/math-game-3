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

ui.onAnswerGiven((msg: string) => {
  if (answer === '') return; // todo
  if (getLastLogRow()?.getAttribute('data-expected-answer') === answer) {
    alert('Correct!');
  }