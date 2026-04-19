import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

window.cadastrar = async () => {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  await createUserWithEmailAndPassword(auth, email, senha);
  alert("Cadastro feito!");
};

window.login = async () => {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  await signInWithEmailAndPassword(auth, email, senha);
  window.location.href = "dashboard.html";
};