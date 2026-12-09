// ==========================================================================
// A Tabuada
// ==========================================================================


// ==========================================================================
/*for (let i = 0; i < 3; i++) { 


kel primeiro parte ta sirbi pa difine um variavel ki
txoma "i" e ki si valor inicial é 0

kel segundo parte é condicao, ta sirbi pa fla
enquanto: kel condicao faze um certo kz

kel tirsero parte ta sirbi pa fla kz
ki é tem ki faze e na kel kazu li
é ta adiciona mas um valor riba de "i"

*/
// ==========================================================================


// ==========================================================================
/*for (let i = 10; i > 0; i -= 3) { console.log(i); }

eh ta fz quase mesmo kz ki kel di riba la, mas na kel
kezu li, é ta tra 3 valor di kel valor de "i" sempre ki
"i" é maior ki zero;

Na console ta parsi 
10
7
4
1
*/
// ==========================================================================
// ==========================================================================

function pedirNumeroDeUmADez(){
    let numero;
    let valido = false;
    do{

        const entrada = prompt("Que tabuada queres ver?(1 a 10)");

        
    if(entrada === null){
        return 0;

    }

    const textoLimpo = entrada.trim();
    numero = textoLimpo === "" ? NaN : Number(textoLimpo);

    valido = Number.isInteger(numero) && numero >= 1 && numero <= 10;

    if (!valido){
        console.log("Introduza um Nº valido e inteiro (1 a 10)");
    }

    } while (!valido);
    return numero;

}


function mostrarTabuada(numero){
    for( let i=1; i<=10 ; i++){
        console.log(`${numero} x ${i} = ${numero * i}`)
    }
}

function somarTabuada(numero){
    let soma = 0;

    for( let i=0; i<=10; i++){
        soma += numero * i;
    }
    return soma;
}

function mostrarResultadosPares(numero){
    for( let i=0; i<=10; i++){
        const resultado = numero * i;

        if(resultado % 2 !== 0){
            continue;
        } console.log(resultado);
    }
}

const numeroEscolhido = pedirNumeroDeUmADez();

if(numeroEscolhido !==0){
    mostrarTabuada(numeroEscolhido);

    const soma = somarTabuada(numeroEscolhido);
    console.log(`A soma da Tabuada do ${numeroEscolhido} é ${soma}.`);

    mostrarResultadosPares(numeroEscolhido);
}


/*let respostaNum = parseInt(prompt("Que tabuada querem ver? (1 a 10): "));
    if(Number.isInteger(respostaNum)){
    
    } */