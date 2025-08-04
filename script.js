// Frases que se mostrarán cuando se haga clic en el corazón
const frases = [
  "Me gustan tus ojos 👀",
  "Me gustas tú 💘",
  "Te amo ❤️",
  "Te extraño 💭"
];

// Función que selecciona una frase aleatoria y la muestra
function mostrarFrase() {
  const indice = Math.floor(Math.random() * frases.length);
  const fraseElemento = document.getElementById("frase");
  fraseElemento.textContent = frases[indice];
}
