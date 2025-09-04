let criaturaNome = prompt("Informe o nome da sua criatura:");
let vida = 10;
let forca = Math.floor(Math.random() * 3) + 1; 
let nivel = 1;

const vidaBase = vida;
const forcaBase = forca;
const nivelBase = nivel;

let pontosVitoria = 0;
let pontosDerrota = 0;

let menuEscolha = "";

while (menuEscolha !== "4") {
  menuEscolha = prompt(
    "=== MENU PRINCIPAL ===\n" +
    "1) Entrar em batalha\n" +
    "2) Histórico de combates\n" +
    "3) Detalhes da criatura\n" +
    "4) Encerrar jogo\n\n" +
    "Selecione uma opção:"
  );

  if (menuEscolha === "1") {
    let oponenteVida = Math.floor(Math.random() * 6) + 5; 
    let oponenteForca = Math.floor(Math.random() * 5); 

    console.log("=== COMBATE INICIADO ===");
    console.log(
      `${criaturaNome} (Vida: ${vida}, Força: ${forca}) VS Adversário (Vida: ${oponenteVida}, Força: ${oponenteForca})`
    );

    let turnoAtual = 0;
    let vidaJogador = vida;
    let vidaInimigo = oponenteVida;

    while (vidaJogador > 0 && vidaInimigo > 0) {
      if (turnoAtual % 2 === 0) {
        vidaInimigo -= forca;
        console.log(`${criaturaNome} atacou! Vida do oponente: ${vidaInimigo}`);
      } else {
        vidaJogador -= oponenteForca;
        console.log(`Oponente atacou! Vida de ${criaturaNome}: ${vidaJogador}`);
      }
      turnoAtual++;
    }

    if (vidaJogador > 0) {
      console.log("Você venceu a batalha!");
      pontosVitoria++;
      nivel++;

      let upgrade = prompt("Escolha um bônus: 1 = +1 Vida, 2 = +1 Força");
      if (upgrade === "1") {
        vida += 1;
        console.log(`${criaturaNome} aumentou sua vida! Vida atual: ${vida}`);
      } else {
        forca += 1;
        console.log(`${criaturaNome} aumentou sua força! Força atual: ${forca}`);
      }

    } else {
      console.log("Sua criatura foi derrotada...");
      pontosDerrota++;
    }

  } else if (menuEscolha === "2") {
    console.log(`Vitórias: ${pontosVitoria} | Derrotas: ${pontosDerrota}`);

  } else if (menuEscolha === "3") {
    console.log("=== STATUS DA CRIATURA ===");
    console.log(`Início -> Nome: ${criaturaNome}, Vida: ${vidaBase}, Força: ${forcaBase}, Nível: ${nivelBase}`);
    console.log(`Atual -> Nome: ${criaturaNome}, Vida: ${vida}, Força: ${forca}, Nível: ${nivel}`);

  } else if (menuEscolha === "4") {
    console.log("Finalizando o jogo. Até a próxima!");

  } else {
    console.log("Entrada inválida. Por favor, tente novamente.");
  }
}
