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
const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoAdultos = document.querySelector("#adultos");
const campoCriancas = document.querySelector("#criancas");
const campoEncontro = document.querySelector("#encontro");
const campoTermos = document.querySelector("#termos");
const MAXIMO_PESSOAS = 10;
//==================================================================================================
//==============================Validacao=Do=Nome===================================================

function validarNome (nome) {
    if (nome.trim().length < 3) {
        return "Nome Invalido Tente Novamente!!! Dica: Minimo 3 Caracteres"
    }
    return "";
}
//===================================================================================================
//==============================Validacao=Do=Email===================================================


function validarEmail(emailInsirido){
    const email = emailInsirido.trim().toLowerCase();
    if (email === ""){
        return"O e-mail é obrigatório";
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

function validarData(dataInserida){
    if (dataInserida === ""){
        return"A data eh obrigatoria!!!";
    }
    if (dataInserida < hojeEmTexto()){
        return `A não ser que tenhas uma máquina do tempo, escolha uma data apartir de hoje!!!`;
    }
    return"";
}
//=========================================================================================================
//======================================Criancas=e=Adultos==============================================

function validarAdultos(valorAdultos) {
    const numAdultos = Number(valorAdultos);

    if (valorAdultos === "" || isNaN(numAdultos) || !Number.isInteger(numAdultos) || numAdultos < 1 || numAdultos > 10) {
        return "O número de adultos deve ser um número inteiro entre 1 e 10.";
    }
    return "";
}

function validarCriancas(valorCriancas, valorAdultos) {
    const numCriancas = Number(valorCriancas);
    const numAdultos = Number(valorAdultos);

    if (valorCriancas === "" || isNaN(numCriancas) || !Number.isInteger(numCriancas) || numCriancas < 0 || numCriancas > 10) {
        return "O número de crianças deve ser um inteiro entre 0 e 10.";
    }

    if (numAdultos + numCriancas > 10) {
        return "O total de adultos e crianças não pode ultrapassar 10 pessoas.";
    }

    return "";
}

//=========================================================================================================

//======================================Validason=de=Encontro==============================================

function validarPontoDeEncontro(encontro){
    if(encontro === ""){
        return"Tens que escolher um ponto de encontro!!!";
    }
    return"";
}

//=========================================================================================================

//======================================Validason=de=Condicoes=============================================

function validarCondicao(staMarcado){
    if(!staMarcado){
        return"Nao podes prosseguir sem Aceitar os Termos!!!";
    }
    return"";
}


//=========================================================================================================
function erroDoCampo(campo){
    switch(campo.id){
        case "nome":
            return validarNome(campo.value);
        case "email":
            return validarEmail(campo.value);
        case "telefone":
            return validarTelefone(campo.value);
        case "data":
            return validarData(campo.value);
        case "adultos":
            return validarAdultos(campo.value);
        case "criancas":
            return validarCriancas(campo.value, campoAdultos.value);
        case "encontro":
            return validarPontoDeEncontro(campo.value);
        case "termos":
            return validarCondicao(campo.checked);
        default:
            return "";
    }
}

//==========================================================================================================

function validarCampo(campo) {
    const erro = erroDoCampo (campo);
    const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

    paragrafoErro.textContent = erro;

    if (erro === "") {
        campo.removeAttribute("area-invalid")
        return true;
    }
    campo.setAttribute("area-invalid", true);
    return false;
}

//==========================================================================================================


const camposValidados = [
    campoNome, 
    campoEmail,
    campoTelefone, 
    campoData, 
    campoAdultos, 
    campoCriancas,
    campoEncontro, 
    campoTermos,];

//==========================================================================================================
/*==Kel parti li ta sirbi pa validason de campo contisi logo oras ki nu sai di kel campo
Por exemplo si nu poi um email invalido, nu ka mesti ki bai clica na
inscrever pa parsi kel mensagem de erro na campo de Email==*/
camposValidados.forEach((campo) => {
    // 1. Quando sai do campo (blur), valida e mostra o erro se existir
    campo.addEventListener("blur", () => {
        validarCampo(campo);
    });

    // 2. Enquanto escreve/muda (input), se já tiver erro, revalida para o limpar assim que corrigir
    campo.addEventListener("input", () => {
        const paragrafoErro = document.querySelector(`#erro-${campo.id}`);
        // Se já tiver texto de erro, validamos novamente para ver se já corrigiu
        if (paragrafoErro.textContent !== "") {
            validarCampo(campo);
        }
    });
});
//==========================================================================================================
//==========================================================================================================

    function validarFormulario() {
        let primeiroErrado = null;
        for (const campo of camposValidados) {
            if (!validarCampo(campo)) {
                primeiroErrado = campo;
                break;
            }
        }
        
        if (primeiroErrado) {
            primeiroErrado.focus();
            return false;
        }
        return true;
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

