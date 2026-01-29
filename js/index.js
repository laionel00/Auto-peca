import { auth, db } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const msgErro = document.getElementById("msgErro");

// Sessão persistente
setPersistence(auth, browserLocalPersistence);

// Função para redirecionar pelo perfil
async function redirecionarUsuario(user) {
  try {
    const docRef = doc(db, "usuarios", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const perfil = docSnap.data().perfil;
      console.log(`✅ Login bem-sucedido: ${user.email}, Perfil: ${perfil}`);

      if (perfil === "loja") {
        window.location.href = "menu-loja.html";
      } else {
        window.location.href = "busca.html"; // futuro usuário comum
      }
    } else {
      console.log("⚠ Usuário não encontrado no Firestore");
      msgErro.innerText = "Perfil não cadastrado";
    }
  } catch (error) {
    console.error(error);
    msgErro.innerText = "Erro ao verificar perfil";
  }
}

// Login com email/senha
document.getElementById("btnLogin").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(userCredential => redirecionarUsuario(userCredential.user))
    .catch(() => msgErro.innerText = "E-mail ou senha inválidos");
});

// Login com Google
const provider = new GoogleAuthProvider();
document.getElementById("btnGoogle").addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then(result => redirecionarUsuario(result.user))
    .catch(() => msgErro.innerText = "Erro ao entrar com Google");
});
