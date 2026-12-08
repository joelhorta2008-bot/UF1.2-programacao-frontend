// ==========================================================================
// A Hiace para o Interior
// ==========================================================================
let opcaoDoDestino = parseInt(
  prompt(
    "Escolha o destino:\n1 - Assomada\n2 - Tarrafal\n3 - Pedra Badejo\n4 - Cidade Velha"
  ),
  10
);

let nomeDestino = "";
let precoBase = 0;

switch (opcaoDoDestino) {
  case 1:
    nomeDestino = "Assomada";
    precoBase = 250;
    break;
  case 2:
    nomeDestino = "Tarrafal";
    precoBase = 500;
    break;
  case 3:
    nomeDestino = "Pedra Badejo";
    precoBase = 200;
    break;
  case 4:
    nomeDestino = "Cidade Velha";
    precoBase = 100;
    break;
  default:
    console.log("Esse destino não existe.");
    break;
}

// Só continua se o destino for válido
if (nomeDestino !== "") {
  let idade = parseInt(prompt("Qual é a sua idade?:"), 10);
  let hora = parseInt(prompt("Qual é a hora (0 - 23) da viagem?:"), 10);
  let bagagemInput = prompt("Leva bagagem grande? (s/n)");
  let bagagem = bagagemInput ? bagagemInput.trim().toLowerCase() : "n";

  // 3. Validação da idade e da hora
  const idadeInvalida = isNaN(idade) || idade < 0 || idade > 120;
  const horaInvalida = isNaN(hora) || hora < 0 || hora > 23;

  if (idadeInvalida || horaInvalida) {
    console.log("Erro: idade ou hora inválida.");
  } else {
    // 4. Cálculo da tarifa base conforme a idade
    let tarifa = precoBase;
    let tipoTarifa = "Normal";

    if (idade < 5) {
      tarifa = 0;
      tipoTarifa = "Grátis (menos de 5 anos)";
    } else if (idade < 12 || idade >= 65) {
      tarifa = precoBase / 2;
      tipoTarifa = "Meia tarifa";
    }

    // Bagagem grande (+100 escudos)
    const temBagagemGrande = bagagem === "s";
    const custoBagagem = temBagagemGrande ? 100 : 0;

    // Viagem noturna: às 19h ou depois, ou antes das 6h (+50 escudos)
    const eNoturna = hora >= 19 || hora < 6;
    const custoNoturno = eNoturna ? 50 : 0;

    const total = tarifa + custoBagagem + custoNoturno;

    // 5. Resumo na consola
    console.log("=== Resumo da Viagem ===");
    console.log("Destino:", nomeDestino);
    console.log("Hora:", `${hora}h`);
    console.log("Tarifa:", `${tarifa} escudos (${tipoTarifa})`);
    console.log("Bagagem grande:", temBagagemGrande ? "Sim (+100 escudos)" : "Não (0 escudos)");
    console.log("Viagem noturna:", eNoturna ? "Sim (+50 escudos)" : "Não (0 escudos)");
    console.log("Total a pagar:", `${total} escudos`);
  }
}