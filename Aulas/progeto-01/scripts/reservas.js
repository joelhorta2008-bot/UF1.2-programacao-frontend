const MAXIMO_PESSOAS = 8;

const PESSOAS_COM_SINAL = 5;

const SINAL_POR_PESSOA = 200;

const MAXIMO_OBSERVACOES = 150;

//===============================================================================


const formulario = document.querySelector("#reserva");

const campoNome = document.querySelector("#nome");

const campoTelefone = document.querySelector("#telefone");

const campoData = document.querySelector("#data");

const campoHora = document.querySelector("#hora");

const campoNumeroPessoas = document.querySelector("#pessoas");

const campoEmail = document.querySelector("#email");

const campoObservacoes = document.querySelector("#observacoes");

const campoAceito = document.querySelector("#aceito");

//===============================================================================

const textoSinal = document.querySelector("#sinal");

const contador = document.querySelector("#contador");

const mensagem = document.querySelector("#mensagem");

const listaReservas = document.querySelector("#lista-reservas");

const semReservas = document.querySelector("#sem-reservas");

//===============================================================================

formulario.addEventListener("submit",(evento) => {

    evento.preventDefault();

    console.log(`Nome: ${campoNome.value}`);

});


//==============================Validacao=Do=Nome================================

function validarNome (nome) {
    if (nome.trim().length < 3) {
        return "Nome Invalido!!! Insira um nome e tente Novamente"
    }
    return "";
}

//==============================Validacao=Do=Nº=de=Telefone=====================

function validarTelefone (Telefone) {
    if (Telefone.trim().length !==7){
        return `Telefone Invalido!!! O Nº de telefone deve conter 7 dígitos`;
    }
    return "";
}