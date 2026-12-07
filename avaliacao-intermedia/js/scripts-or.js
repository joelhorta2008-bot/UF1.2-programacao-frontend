// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: ... Leandro Varela
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.
//================================================================================================
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoAdultos = document.querySelector("#adultos");
const campoCriancas = document.querySelector("#criancas");
const campoEncontro = document.querySelector("#encontro");
const campoTermos = document.querySelector("#termos");

//*=================================================================================================
const MAXIMO_CRIANCA_ADULTO = 10;
//==================================================================================================
//==============================Validacao=Do=Nome===================================================

function validarNome (nome) {
    if (nome.trim().length < 3) {
        return "Nome Invalido!!! Insira um nome e tente Novamente"
    }
    return "";
}
//===================================================================================================
//==============================Validacao=Do=Email===================================================


function validarEmail(emailInsirido){
    const email = emailInsirido.trim().toLowerCase();
    if (email === ""){
        return;
    }
    const arroba = email.indexOf("@");
    
    if ( arroba < 1 || arroba === email.length - 1 || email.includes(" ")){
        return `"Insira um email Válido. Ex: "examplo@exemplo.com"`;
    }
    return "";
}



//===================================================================================================
//==============================Validacao=Do=Nº=de=Telefone==========================================


function validarTelefone (Telefone) {
    if (Telefone.trim().length !==7){
        return `Telefone Invalido!!! O Nº de telefone deve conter 7 dígitos`;
    }
    return "";
}

//===================================================================================================
//=================================Validason de Data=================================================

function validarData(){
    if (campoData.value === ""){
        return"";
    }
    if (campoData.value < hojeEmTexto()){
        return `A não ser que tenhas uma máquina do tempo, escolha uma data apartir de hoje!!!`;
    }
    return"";
}
//=========================================================================================================
//=========================================================================================================

function validarNumeroDePessoas(){
    const numeroCriancaInserido = campoCriancas.value
    const numeroAdultoInserido = campoAdultos.value

    if(numeroAdultoInserido + numeroCriancaInserido > MAXIMO_CRIANCA_ADULTO){
        return`O numero maximo de criancas e adultos nao pode ultrapassar ${MAXIMO_CRIANCA_ADULTO}`;
    }
    return"";
}

//=========================================================================================================

/*=====Kel parti li ta sirbi pa oras ki bu ta manda formulario, js por traz de pagina ta Se a tua função de
validação detetar algum erro (ou seja, retornar false), o código para logo ali e o formulário não é enviado.
 Se estiver tudo certo, ele segue e mostra a mensagem de sucesso na consola
*/



formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    console.log("Formulario enviado com Sucesso!!!");
});


