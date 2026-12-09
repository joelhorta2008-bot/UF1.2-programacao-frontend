// ==========================================================================
// O Mealheiro para o Carnaval
// ==========================================================================

function pedirNumeroPositivo(pergunta){
    let num;
    let valido = false;
    do{
        const entrada = prompt(pergunta);

        if(entrada === null){
            return 0;
        }

        const limpo = entrada.trim();
        num = limpo === "" ? NaN : Number(limpo);

        valido = !Number.isNaN(num) && num > 0;

        if (!valido){
            console.log("Insira um Nº valido e que seja maior do que Zero!!")
        }
    } while(!valido);
    return num;
}

function  diasParaPoupar(objetivo, porDia){
    let total = 0;
    let dias = 0;

    while (total < objetivo) {
    dias++;
    total += porDia;

    if (dias % 7 === 0) {
      total += 500;
      console.log(`Semana ${dias / 7}: ${total} escudos`);
    }
  }

  return dias;
}

function semanasEDias(dias) {
  const semanas = Math.floor(dias / 7);
  const restoDias = dias % 7;
  return `${semanas} semana(s) e ${restoDias} dia(s)`;
}

const precoViagem = pedirNumeroPositivo("Qual é o preço da viagem? (em escudos)");

if (precoViagem !== 0) {
  const poupancaDiaria = pedirNumeroPositivo("Quanto conseguem poupar por dia? (em escudos)");

  if (poupancaDiaria !== 0) {
    const totalDias = diasParaPoupar(precoViagem, poupancaDiaria);
    const resumoTempo = semanasEDias(totalDias);
    console.log(`Precisam de ${totalDias} dias: ${resumoTempo}.`);
  }
}