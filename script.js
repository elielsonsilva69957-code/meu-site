function comprar() {
  const mensagem = "Oi, quero aprender a ganhar dinheiro com IA 😈";
  const numero = "5591992556490";

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.location.href = url;
}