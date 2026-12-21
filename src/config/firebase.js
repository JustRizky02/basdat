import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyDWrpmGyG4BS1P6F3_4jkYzYfXq9PLES6M",
    authDomain: "villa-idaman.firebaseapp.com",
    projectId: "villa-idaman",
    storageBucket: "villa-idaman.firebasestorage.app",
    messagingSenderId: "547110033090",
    appId: "1:547110033090:web:4222c2d8aa5a174dc7cd5b",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
