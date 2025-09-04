let qtdSomas = 0;
let qtdSubtracoes = 0;
let qtdMultiplicacoes = 0;
let qtdDivisoes = 0;

let acao = "";

while (acao !== "e" && acao !== "E") {
  acao = prompt(
    "=== CALCULADORA INTERATIVA ===\n" +
    "a) Adição\n" +
    "b) Subtração\n" +
    "c) Multiplicação\n" +
    "d) Divisão\n" +
    "e) Sair\n\n" +
    "Digite a opção desejada:"
  );

  if (acao === "a" || acao === "A") {
    let numero1 = parseFloat(prompt("Digite o primeiro número:"));
    let numero2 = parseFloat(prompt("Digite o segundo número:"));
    console.log("Soma =", numero1 + numero2);
    qtdSomas++;
  } 
  else if (acao === "b" || acao === "B") {
    let numero1 = parseFloat(prompt("Digite o primeiro número:"));
    let numero2 = parseFloat(prompt("Digite o segundo número:"));
    console.log("Subtração =", numero1 - numero2);
    qtdSubtracoes++;
  } 
  else if (acao === "c" || acao === "C") {
    let numero1 = parseFloat(prompt("Digite o primeiro número:"));
    let numero2 = parseFloat(prompt("Digite o segundo número:"));
    console.log("Multiplicação =", numero1 * numero2);
    qtdMultiplicacoes++;
  } 
  else if (acao === "d" || acao === "D") {
    let numero1 = parseFloat(prompt("Digite o primeiro número:"));
    let numero2 = parseFloat(prompt("Digite o segundo número:"));
    if (numero2 !== 0) {
      console.log("Divisão =", numero1 / numero2);
      qtdDivisoes++;
    } else {
      console.log("Erro: não é possível dividir por zero.");
    }
  } 
  else if (acao === "e" || acao === "E") {
    console.log("\n--- RESUMO DAS OPERAÇÕES REALIZADAS ---");
    console.log("Adições feitas:", qtdSomas);
    console.log("Subtrações feitas:", qtdSubtracoes);
    console.log("Multiplicações feitas:", qtdMultiplicacoes);
    console.log("Divisões feitas:", qtdDivisoes);
    console.log("Programa finalizado.");
  } 
  else {
    console.log("Opção inválida. Tente novamente com uma letra de a a e.");
  }
}
