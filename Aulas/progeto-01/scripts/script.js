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
/* let resposta = prompt("Quantidade de Capuccino que queres:")
quantidade = parseInt(resposta);
*/
let total = "0";

total = preco*quantidade;

console.log(nome + " pediu " + quantidade + " " + nomcafe);
console.log(" O total a pagar e de " + total + " escudos.");

//====================================================================
// Aula 2 - Operadores e Estruturas de Controlo
//A Caixa do Café Morabeza
//====================================================================

const aluno = "Leandro"
console.log(`O nome do aluno e: ${aluno}`); // o nnome do aluno e: Leandro

const precoCafe = 80;
const precoCapuccino = 50;
console.log(`A soma dos doi e: ${precoCafe + precoCapuccino}`);
console.log(`: ${precoCapuccino - precoCafe}`);
console.log(`O preco de tres cafes e: ${precoCafe * 3}`);
console.log(`Black Friday preco e pela metade: ${precoCafe / 2}`);
console.log(`Resto da divisao: ${precoCafe % 2}`);
console.log(`Exponencial: ${precoCafe ** 2}`);

let caixa = 0;
let poteGorjeta = 0;

//vendi um cafe
caixa += precoCafe; // caixa = caixa + precoCafe
poteGorjeta += precoCafe * 0.1; // poteGorgeta + precoCafe * 0.1

//vendi um capuccino
caixa += precoCapuccino; // caixa = caixa + precoCafe
caixa -= precoCafe * 0.1; // caixa = caixa - precoCafe *0.1

poteGorjeta /= 2;

console.log(`o valor atual da caixa e: ${caixa}`);

let numClientes = 0;
// ++ incrementa (adiciona) mais 1 sobre o valor atual
// -- decrementa (subtrai) mais 1 do valor atual


// entro um cliente novo
numClientes++; //adiciona mais 1 sobre o nº de clientes // era 0 e ficou 1
//entrou mais um cliente
numClientes++; //adiciona mais 1 sobre o nº de clientes // era 1 e ficou 2

//saui um cliente
numClientes--; // subtrai 1 do numero de clientes //eram 2 e ficou 1

console.log(`o nº atual de clientes e: ${numClientes}`);

//operadores de comparacao

//vereficar se o preco de cafe e maior do que 100, se for dou u bonos de 10% de gorjeta
console.log(precoCafe > precoCapuccino);//true
console.log(precoCapuccino > precoCafe);//false


// verifica se o valor do caixa atual e maior do que 100, se for dou um bonos de 10% de gorjeta

console.log(caixa > 100); //true

//calculo de troco da venda de um cafe
let valorPago = 200;
console.log(valorPago > precoCafe)//true
console.log(`o troco e de: ${valorPago - precoCafe}`);

//calculo de troco ma venda de um cafe
let valorPago2 = 50;
console.log(valorPago === precoCapuccino)//true
console.log(`o troco e de: ${valorPago2 - precoCapuccino}`);


//OPERADORES LOGICOS


// && = e
const age = 18;
const genero = "m";

console.log(10 > 5 &&  10 > 14 );
console.log( age >= 18 && genero === "m");

// || = ou
const temCartaoFidelidade = true;
const temCupomDesconto = false;

console.log( temCartaoFidelidade || temCupomDesconto );// true || false =>
console.log(!temCartaoFidelidade); // !true => false

// ESTRUTURAS DE CONTROLE
//DESISORES

/*
if = se
else = senao
else if = senao se
switch = escolha
*/

/*

se (condicao for verdadeira) entao {
    // faca isto
}   senao entao {
    //faca aquilo
}   senao se (outra condicao for verdadeiro)entao {
    //faca isto
}


    se idade fpr maior do que 18 entao
        // pode entrar na festa
    senao se estiver acompanhado por um responsavel entao
        // pode entrar
    senao
        // nao pode entrar na festa
*/

if ( age >= 17){
    console.log("E maior de idade");
}
else{
    console.log("nao e maior de idade");
}

if ( age >= 18 && genero === "m"){
    console.log("El e um grande Homi");
}
else if (age >= 18 && genero==="f" ) {
    console.log("el e um grande Mudjer");
}

const nacionalidade = "cv";
switch (nacionalidade){
    case "cv":
    console.log("Kualeh nha mano");
    break
case"Portugal": 
    console.log("Como estas irmao");
    break
case"Guine": 
    console.log("Eh cuman de corpo");
    break
case"Senegal": 
    console.log("Na nga def");
    break
default:
    console.log("agh kz mo stou???");
}

//CICLOS

//for --> usamos quando soubermos exatamente quantas vezes queremos que o 
//ciclo rode

for (let i= 1; i <= 5; i++){
    console.log(`Cliente numero ${i}`);
}

let precoTemp = 90;
for (let quantidade = 1; quantidade <= 5; quantidade++){
    console.log(`${quantidade} cafes custam : ${precoTemp * quantidade}`);
}

// contador que conta de 10 a 0
for (let i= 10; i >= 0; i--){
    console.log(`Tempo Restante: ${i}`);
}

//while --> usase quando nao sabemos quantas vexes queremos que o
//Ciclo rode

const precoMoinho = 5000;
const poupancaDiaria = 100;
let totalPoupado = 0;
let dia = 1;
//while
while (totalPoupado <= precoMoinho) {
    totalPoupado += poupancaDiaria;
    dia++;
}

// FUNÇÕES

function saudar(){
    console.log("ola, bem vindo ao cafe Morabeza");
}
saudar();//chamar a funcao e executar o codigo
let nomeCliente;
function receberNomeDoCliente(nomeCliente){
    nomeCliente = nome;
}
//funcao
function saudarNovoCliente(){
    console.log(`ola ${nomeCliente}, bem vindo ao café Morabeza`)
}

receberNomeDoCliente("Leandro");
saudarNovoCliente ();
//funcao
function calcularDesconto(quantidade, temCartao){
    let desconto = 0;
    if (desconto >= 10){
        desconto = 15;
    } else if(quantidade >= 5){
        desconto = 10;
    }
    if (temCartao){
        desconto += 5;
    }
    return desconto;
}
const valorDeDesconto = calcularDesconto(5, true);// variavel valorDeDesconto recebe o valor de retorno da funcao ex:(15)
console.log(`Desconto calculado: ${valorDeDesconto}`);
function aplicarDesconto(subtotal, desconto){
    let valorFinal;
    valorFinal = subtotal - (subtotal * desconto) / 100;
    return valorFinal;
}
let totalAPagar = aplicarDesconto(150, valorDeDesconto);
console.log(`O valor final a pagar é de^: ${totalAPagar}CVE`);
function nomeDaFuncao(parametro){
    //corpo da funcao
    //retorno da funcao
}
const nomeDoArrowFuncao = () => {
    //corpo da funcao
    //retorno da funcao
}
nomeDaFuncao("parametro");
//Arrays
const produtos = ["Cafe", "Capuccino", "Mocha", "Ice Tea", "Sopa"];
console.log(produtos);
console.log(produtos[2]);
produtos[4] = "Sanduiche";//substitui o item na posicao 4
produtos.push("Bolo");//adiciona mais um item no final do array
produtos.pop();//remove o ultimo elemento do array
//arrays de alunos
const alunos = [
    {
        nome: "Leandro",
        idade: 17,
        morada: "Vila Nova",
    },
    {
        nome: "Edson",
        idade: 200,
        morada: "Um zona Ki tem nomi stranho",
    },
    {
        nome: "Keven",
        idade: 30,
        morada: "Eugenio Lima",
    },
];
//adiciona mais um aluno no final do array
alunos.push({
    nome: "Tiza",
    idade: 20,
    morada: "Achadinha",
});
//=============================================
//substitui o item (morada) na posicao 1
alunos[1].morada = "Dubai";
console.log(alunos);
//==============================================
//nka sabi pake ki ta sirbi
for (let i = 0; i < alunos.length; i++){
    console.log(alunos[i]);
};
const estado = document.querySelector("#estado");
const selo = document.querySelector("#selo");
const hora = new Date().getHours();
const aberto = hora >= 7 && hora < 20;
if (aberto){
    estado.textContent = `Estamos Aberto: sao ${hora} e fechamos as 20h`;
    estado.classList.add("aberto");
    selo.src ="./imagens/aberto.svg";
    selo.alt = "Selo Aberto";
} else{
    estado.textContent = `Estamos Fechados: sao ${hora} e abrimos as 7h`;
    estado.classList.add("Fechados");
    selo.src ="./imagens/fechado.svg";
    selo.alt = "Selo Fechado";
}
selo.hidden = false;
const menu = document.querySelector("#lista-menu")
const itemMenu = document.createElement("li");
itemMenu.textContent = "Café-Expresso";
menu.appendChild(itemMenu);
const itemMenu2 = document.createElement("li");
itemMenu2.textContent = "Chá";
menu.appendChild(itemMenu2);
const itemMenu3 = document.createElement("li");
itemMenu3.textContent = "Cappucino";
menu.appendChild(itemMenu3);
const itemMenu4 = document.createElement("li");
itemMenu4.textContent = "Suco";
menu.appendChild(itemMenu4);
//
const button = document.querySelector("#abrir-loja");
button.addEventListener("click", () => {
    console.log("Loja Aberta!!!");
})