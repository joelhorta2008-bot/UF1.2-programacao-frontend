const MAXIMO_PESSOAS = 8;

const PESSOAS_COM_SINAL = 5;

const SINAL_POR_PESSOA = 200;

const MAXIMO_OBSERVACOES = 150;

//================================================================================================


const formulario = document.querySelector("#reserva");

const campoNome = document.querySelector("#nome");

const campoTelefone = document.querySelector("#telefone");

const campoData = document.querySelector("#data");

const campoHora = document.querySelector("#hora");

const campoNumeroPessoas = document.querySelector("#pessoas");

const campoEmail = document.querySelector("#email");

const campoObservacoes = document.querySelector("#observacoes");

const campoAceito = document.querySelector("#aceito");

//================================================================================================

const textoSinal = document.querySelector("#sinal");

const contador = document.querySelector("#contador");

const mensagem = document.querySelector("#mensagem");

const listaReservas = document.querySelector("#lista-reservas");

const semReservas = document.querySelector("#sem-reservas");


//==============================Validacao=Do=Nome===================================================

function validarNome (nome) {
    if (nome.trim().length < 3) {
        return "Nome Invalido!!! Insira um nome e tente Novamente"
    }
    return "";
}

//==============================Validacao=Do=Nº=de=Telefone==========================================


function validarTelefone (Telefone) {
    if (Telefone.trim().length !==7){
        return `Telefone Invalido!!! O Nº de telefone deve conter 7 dígitos`;
    }
    return "";
}


//==============================Validacao=Do=Email=======================================================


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


//==============================Validacao=Da=Data======================================================

function hojeEmTexto (){
    return new Date().toISOString().slice(0, 10);
}

function validarData(){
    if (data === ""){
        return"";
    }
    if (data < hojeEmTexto()){
        return `A não ser que tenhas uma máquina do tempo, escolha uma data apartir de hoje!!!`;
    }
    return"";
}

//==============================Validacao=Da=Hora====================================================


function validarHora(hora){
    if (hora === ""){
        return "Escolha a hora!";
    }
    return"";
}

//==============================Validacao=Do=Nº=Maximo=de=Pessoas====================================

function numeroDePessoasValido(numero){
    if(numero < 1 || numero > MAXIMO_PESSOAS){
        return`O Nº de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}`;
    }
    return"";
}


//==============================Validacao=Da=Observacao====================================================


function observacoesValidas(observacoes){
    if(observacoes.length > MAXIMO_OBSERVACOES){
        return`As observacoes excedem o limite de ${MAXIMO_OBSERVACOES} caracteres.`;
    }
    return"";
}


//==============================Validacao=Da=Aceitação====================================================


function validarAceite(){
    if(!campoAceito.checked){
        return`Para enviar esta reserva deve aceitar os termos!!!`;
    }
    return"";
}
//=========================================================================================================
function erroDoCampo(campo){
    switch(campo.id){
        case "nome":
            return validarNome(campo.value);
        case "telefone":
            return validarTelefone(campo.value);
        case "data":
            return validarData(campo.value);
        case "hora":
            return validarHora(campo.value);
        case "pessoas":
            return numeroDePessoasValido(campo.value);
        case "email":
            return validarEmail(campo.value);
        case "observacoes":
            return observacoesValidas(campo.value);
        case "aceito":
            return validarAceite(campo.value);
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
    campoTelefone, 
    campoData, 
    campoHora, 
    campoNumeroPessoas, 
    campoEmail, 
    campoObservacoes, 
    campoAceito];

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

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    console.log("Formulario enviado com Sucesso!!!");
});
