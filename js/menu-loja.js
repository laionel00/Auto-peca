import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { doc, getDoc, collection, addDoc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

// Seletores
const btnLogout = document.getElementById("btnLogout");
const nomeLoja = document.getElementById("nomeLoja");
const emailLoja = document.getElementById("emailLoja");
const formPeca = document.getElementById("formPeca");
const listaPecas = document.getElementById("listaPecas");
const msgPeca = document.getElementById("msgPeca");

const sections = document.querySelectorAll(".section");
const menuItems = document.querySelectorAll(".menu ul li[data-section]");

// Logout
btnLogout.addEventListener("click", () => {
  signOut(auth).then(() => window.location.href = "index.html");
});

// Alterna seções via menu
menuItems.forEach(item => {
  item.addEventListener("click", () => {
    const target = item.getAttribute("data-section");
    sections.forEach(sec => sec.classList.add("hidden"));
    document.getElementById(target).classList.remove("hidden");
  });
});

// Verifica sessão e perfil
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const docRef = doc(db, "usuarios", user.uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists() && docSnap.data().perfil === "loja") {
    const data = docSnap.data();
    nomeLoja.textContent = data.nome || "Loja";
    emailLoja.textContent = data.email;
    carregarPecas(user.uid);
  } else {
    window.location.href = "index.html"; // se não for loja, volta
  }
});

// Cadastro de peças
formPeca.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nomePeca").value;
  const valor = document.getElementById("valorPeca").value;
  const localizacao = document.getElementById("localizacaoPeca").value;

  const user = auth.currentUser;

  try {
    await addDoc(collection(db, "pecas"), {
      uidLoja: user.uid,
      nome,
      valor: parseFloat(valor),
      localizacao
    });
    msgPeca.textContent = "✅ Peça cadastrada com sucesso!";
    formPeca.reset();
    carregarPecas(user.uid);
  } catch (error) {
    console.error(error);
    msgPeca.textContent = "❌ Erro ao cadastrar peça";
  }
});

// Carrega peças da loja
async function carregarPecas(uidLoja) {
  listaPecas.innerHTML = "";
  const q = query(collection(db, "pecas"), where("uidLoja", "==", uidLoja));
  const querySnapshot = await getDocs(q);

  querySnapshot.forEach(doc => {
    const data = doc.data();
    const card = document.createElement("div");
    card.classList.add("card-peca");
    card.innerHTML = `
      <strong>${data.nome}</strong><br>
      Valor: R$ ${data.valor}<br>
      Localização: ${data.localizacao}
    `;
    listaPecas.appendChild(card);
  });
}
