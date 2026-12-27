// Este arquivo roda toda vez que o popup é aberto.
// O popup é uma página web comum: aqui você usa o DOM normalmente.

const mensagem = document.getElementById("mensagem");
const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");

formulario.addEventListener("submit", (evento) => {
  // Evita que o formulário recarregue a página do popup.
  evento.preventDefault();

  const nome = campoNome.value.trim() || "World";
  mensagem.textContent = `Hello, ${nome}!`;

  // Para ver este log: clique com o botão direito no popup > Inspecionar > Console.
  console.log("Cumprimentou:", nome);
});
