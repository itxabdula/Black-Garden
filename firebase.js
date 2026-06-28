// ── BLACK GARDEN — FIREBASE MANAGER ──
// Include on every page that needs live data:
// <script src="firebase.js"></script>

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc, setDoc, getDoc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAqu4pheafE0dtYLqQJN1DQ42T-Zg1pdOs",
  authDomain: "black-garden-36636.firebaseapp.com",
  projectId: "black-garden-36636",
  storageBucket: "black-garden-36636.firebasestorage.app",
  messagingSenderId: "602692443040",
  appId: "1:602692443040:web:fc1e8227a1d8f2adabe2c5"
};

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

// ── EXPOSED API ──
window.BG = {
  db,

  // ── LETTERS ──
  async getLetters(){
    const snap = await getDocs(query(collection(db,'letters'), orderBy('createdAt','asc')));
    return snap.docs.map(d=>({id:d.id,...d.data()}));
  },
  async addLetter(data){
    return await addDoc(collection(db,'letters'),{...data, createdAt:Date.now()});
  },
  async deleteLetter(id){
    return await deleteDoc(doc(db,'letters',id));
  },
  onLetters(cb){
    return onSnapshot(query(collection(db,'letters'),orderBy('createdAt','asc')), snap=>{
      cb(snap.docs.map(d=>({id:d.id,...d.data()})));
    });
  },

  // ── MEMORIES ──
  async getMemories(){
    const snap = await getDocs(query(collection(db,'memories'), orderBy('createdAt','asc')));
    return snap.docs.map(d=>({id:d.id,...d.data()}));
  },
  async addMemory(data){
    return await addDoc(collection(db,'memories'),{...data, createdAt:Date.now()});
  },
  async deleteMemory(id){
    return await deleteDoc(doc(db,'memories',id));
  },
  onMemories(cb){
    return onSnapshot(query(collection(db,'memories'),orderBy('createdAt','asc')), snap=>{
      cb(snap.docs.map(d=>({id:d.id,...d.data()})));
    });
  },

  // ── SONGS ──
  async getSongs(){
    const snap = await getDocs(query(collection(db,'songs'), orderBy('createdAt','asc')));
    return snap.docs.map(d=>({id:d.id,...d.data()}));
  },
  async addSong(data){
    return await addDoc(collection(db,'songs'),{...data, createdAt:Date.now()});
  },
  async deleteSong(id){
    return await deleteDoc(doc(db,'songs',id));
  },
  onSongs(cb){
    return onSnapshot(query(collection(db,'songs'),orderBy('createdAt','asc')), snap=>{
      cb(snap.docs.map(d=>({id:d.id,...d.data()})));
    });
  },

  // ── SITE SETTINGS (cake message, etc) ──
  async getSetting(key){
    const snap = await getDoc(doc(db,'settings',key));
    return snap.exists() ? snap.data().value : null;
  },
  async setSetting(key, value){
    return await setDoc(doc(db,'settings',key),{value, updatedAt:Date.now()});
  },
  onSetting(key, cb){
    return onSnapshot(doc(db,'settings',key), snap=>{
      cb(snap.exists() ? snap.data().value : null);
    });
  },

  // ── SAFA'S OWN MEMORIES ──
  async getSafaMemories(){
    const snap = await getDocs(query(collection(db,'safa_memories'), orderBy('createdAt','asc')));
    return snap.docs.map(d=>({id:d.id,...d.data()}));
  },
  async addSafaMemory(data){
    return await addDoc(collection(db,'safa_memories'),{...data, createdAt:Date.now()});
  },
};

console.log('🥀 Black Garden Firebase connected.');
