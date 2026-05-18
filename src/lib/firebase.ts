import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromCache } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId); 
export const auth = getAuth(app);

// Simple connection test as per skill guidelines
async function testConnection() {
  try {
    await getDocFromCache(doc(db, 'test', 'connection'));
  } catch (error) {
    // Expected to fail if cache is empty, but just initializing is usually enough
  }
}
testConnection();
