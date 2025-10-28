import { initializeApp } from 'firebase/app';
import { 
    getAuth,
    signInWithRedirect,
    signInWithPopup,
    GoogleAuthProvider,
 } from 'firebase/auth';

 import{
  getFirestore,
  doc,
  getDoc,
  setDoc
 } from 'firebase/firestore'



 // Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbbapNsQgg_siBnRv4O5vN1vsWrnFlne4",
  authDomain: "crwn-clothing-cyr.firebaseapp.com",
  projectId: "crwn-clothing-cyr",
  storageBucket: "crwn-clothing-cyr.firebasestorage.app",
  messagingSenderId: "3468029531",
  appId: "1:3468029531:web:371d1a154b1d143784d97e"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

const provider = new GoogleAuthProvider();
provider.setCustomParameters({
    prompt: "select_account"
});

export const auth = getAuth();
export const signInWithGooglePopup = () => signInWithPopup(auth, provider);
export const db = getFirestore();

export const createUserDocumentFromAuth = async (userAuth) => {
  const userDocRef = doc(db, 'users', userAuth.uid);
  console.log(userDocRef);
  const userSnapshot = await getDoc(userDocRef);
  console.log(userSnapshot);
  console.log(userSnapshot.exists());

  if(!userSnapshot.exists()){
    const {displayName, email } = userAuth;
    const createdAt = new Date();

    try{
      await setDoc(userDocRef, {
        displayName,
        email,
        createdAt
      });
    }catch(error){
      console.log('error creating user', error.message);
    }
  }
  return userDocRef;

};

