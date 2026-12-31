import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  collection,
  addDoc,
  getDocs,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCfDzT9dYsx0SliS9jWE6xZ_GvdoOri86I",
  authDomain: "monttok-a277a.firebaseapp.com",
  projectId: "monttok-a277a",
  storageBucket: "monttok-a277a.firebasestorage.app",
  messagingSenderId: "776532198254",
  appId: "1:776532198254:web:205a8c6d24249ca6e7777f",
  measurementId: "G-BEFTMK4B9K"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function registerUser(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, "users", cred.user.uid), {
    email: cred.user.email,
    createdAt: serverTimestamp()
  });
  return cred.user;
}

export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export function logoutUser() {
  return signOut(auth);
}

export async function saveUserItem(collectionName, data) {
  const user = auth.currentUser;
  if (!user) throw new Error("يجب تسجيل الدخول أولاً");
  const ref = collection(db, "users", user.uid, collectionName);
  return await addDoc(ref, {
    ...data,
    createdAt: serverTimestamp()
  });
}

export async function getUserItems(collectionName) {
  const user = auth.currentUser;
  if (!user) throw new Error("يجب تسجيل الدخول أولاً");
  const ref = collection(db, "users", user.uid, collectionName);
  const snap = await getDocs(ref);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
