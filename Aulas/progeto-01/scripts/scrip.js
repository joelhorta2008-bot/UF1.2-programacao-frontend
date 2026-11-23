//comentario em linha

/*vamos falar um pouco sobre nada, para começar seria bom terminar, e para continuarmos seria bom parar!

Frase do dia para Refletir:

"a cada dia vc está mais inteligente que o dia seguinte"

*/

/*

    variaveis:
        -let
        -const
        
*/

let nome = "Leandro"; //string
let idade = "17"; //number(inteiro)
const morada="Vila-Nova";//string
let estaPresente= true; //boolean (true or false)
let altura= 1.70; //number (float)
let nota;//indefinido
let media = null; //valor intencional de vazio


nome = "maria";
idade = "28";

console.log("Meu nome e: "+nome, " - Minha idade e: " + idade);
console.log("Minha morada e: " +morada);
console.log(typeof nome); //tipo de dados da variavel nome

let nomcafe = "capuccino";
let preco = "1000";
let quantidade;
let resposta = prompt("Quantidade de Capuccino que queres:")
quantidade = parseInt(resposta);
let total = "0";

total = preco*quantidade;

console.log(nome + " pediu " + quantidade + " " + nomcafe);
console.log(" O total a pagar e de " + total + " escudos.");