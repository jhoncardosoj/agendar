import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.agendar = async () => {
  const nome = document.getElementById("nome").value;
  const data = document.getElementById("data").value;
  const servico = document.getElementById("servico").value;

  await addDoc(collection(db, "agendamentos"), {
    nome,
    data,
    servico,
    status: "pendente"
  });

  alert("Agendamento feito!");
};