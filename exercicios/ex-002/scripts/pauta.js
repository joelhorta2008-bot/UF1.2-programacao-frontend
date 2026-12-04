// ==========================================================================
// A Pauta da Turma
// ==========================================================================
let respostaNome = prompt("Insira o seu nome: ");
let respostaNota = parseFloat(prompt("Insira a sua nota final: "));

if (isNaN(respostaNota) || respostaNota > 20 || respostaNota < 0) {
    console.log(`A nota tem de ser um número de 0 a 20`);
} else {
    let classificacao = "";
    
    if (respostaNota < 10) {
        classificacao = "Não aprovado";
    } else if (respostaNota < 14) {
        classificacao = "Suficiente";
    } else if (respostaNota < 16) {
        classificacao = "Bom";
    } else if (respostaNota < 18) {
        classificacao = "Muito bom";
    } else {
        classificacao = "Excelente";
    }

    let aprovado = respostaNota >= 10;
    let faltaPara20 = 20 - respostaNota;
    let ehPar = respostaNota % 2 === 0;

    console.log(`Nome: ${respostaNome}`);
    console.log(`Nota: ${respostaNota}`);
    console.log(`Classificação: ${classificacao}`);
    console.log(`Aprovado: ${aprovado}`);
    console.log(`Faltaram ${faltaPara20} valores para os 20.`);
    console.log(`A nota é par? ${ehPar}`);
}