// ==========================================================================
// A Hiace para o Interior
// ==========================================================================
let OpcaoDodestino = parseInt(prompt("Escolha o destino:\n1 - Assomada\n2 - Tarrafal\n3 - Pedra Badejo\n4 - Cidade Velha"));
//
let nomeDestino = "";
let precoBase = 0;
//
switch (OpcaoDodestino) {
    //Caso 1 for escolhido
    case 1:
        nomeDestino = "Assomada";
        precoBase = 250;
        break;
        //Caso 2 for escolhido
    case 2:
        nomeDestino = "Tarrafal";
        precoBase = 500;
        break;
        //Caso 3 for escolhido
    case 3:
        nomeDestino = "Pedra Badejo";
        precoBase = 200;
        break;
        //Caso 4 for escolhido
    case 4:
        nomeDestino = "Cidade Velha";
        precoBase = 100;
        break;
/*==============================================================*/
        /*Keli é pa oras ki podu um nº diferente de kes
        ki ta ser Válido
        */
        default:
        console.log("Esse destino não existe.");
        break;
/*==============================================================*/
}
let idade = parseInt(prompt("Qual é a sua idade?:"));
let hora = parseInt(prompt("Qual é a hora(0 - 23) da viagem?:"));
let bagagem = prompt("Leva bagagem grande? (s/n)").toLowerCase();
