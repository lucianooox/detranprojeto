
let idadeUser = prompt("Digite sua idade:");
let estadoUser = prompt("Digite seu estado:").toUpperCase();


if( idadeUser >=18 && estadoUser === "PR"){
  document.getElementById("lascou").innerText = "Parabéns por finalmente poder tirar a carteira de motorista, essa é uma grande conquista!";
  document.getElementById("lascou1").innerText = "Que orgulho ver você alcançando a idade para tirar a carteira, sucesso nessa nova etapa!";
  document.getElementById("lascou2").innerText = "Agora que você pode tirar a carteira, aproveite essa liberdade com responsabilidade.";
} else{
    document.getElementById("lascou").innerText = "Infelizmente você ainda não pode tirar a carteira porque não atingiu a idade mínima.";
    document.getElementById("lascou1").innerText = "No momento não é possível tirar a carteira, é preciso cumprir todos os requisitos primeiro.";
    document.getElementById("lascou2").innerText = "Você ainda não pode tirar a carteira, mas logo chegará a sua vez.";
} 
