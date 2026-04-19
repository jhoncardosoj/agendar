// COLE SUA CONFIG DO FIREBASE AQUI
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC2QuZ54Is5oZmn-rtIzcfhoHTxxzYhq_4",
  authDomain: "agendador-e65ea.firebaseapp.com",,
  projectId: "agendador-e65ea",,
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);