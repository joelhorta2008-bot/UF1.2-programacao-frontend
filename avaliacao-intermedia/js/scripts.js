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
const elementoTotal = document.querySelector("#total");
//==================================================================================================
//==============================Validacao=Do=Nome===================================================

function validarNome (nome) {
    if (nome.trim().length < 3) {
        return "Nome Invalido Tente Novamente!!! Dica: Minimo 3 Caracteres"
    }
    return "";
}
//===================================================================================================



// Array para guardar todas as inscrições feitas
const listaInscricoesArray = [];
const ulInscricoes = document.querySelector("#lista-inscricoes");
const paragrafoSemInscricoes = document.querySelector("#sem-inscricoes");
const divMensagem = document.querySelector("#mensagem");

// Função que desenha a lista de inscrições no ecrã
function renderizarInscricoes() {
    ulInscricoes.innerHTML = ""; // Limpa a lista visual atual

    // 4. Se a lista estiver vazia, mostra o aviso "Ainda não há inscrições."
    if (listaInscricoesArray.length === 0) {
        paragrafoSemInscricoes.style.display = "block";
        return;
    }

    // Se houver inscrições, esconde o aviso
    paragrafoSemInscricoes.style.display = "none";

    // Cria um <li> para cada inscrição guardada no array
    listaInscricoesArray.forEach((inscricao, index) => {
        const li = document.createElement("li");

        // Usamos textContent por segurança (evita ataques XSS)
        li.textContent = `${inscricao.nome} | ${inscricao.totalPessoas} pessoas | ${inscricao.data} | Ponto: ${inscricao.encontro} | Total: ${inscricao.total}$00`;

        // Botão Remover (Passo 3)
        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.addEventListener("click", () => {
            // Tira a inscrição do array usando o seu índice
            listaInscricoesArray.splice(index, 1);
            // Atualiza a lista visualmente
            renderizarInscricoes();
        });

        li.appendChild(btnRemover);
        ulInscricoes.appendChild(li);
    });
}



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
    //(blur) ta sirbi pa analiza si kel campo ki bu sta na skrevi teni erro, logo ki bu sai di kel campo
    campo.addEventListener("blur", () => {
        validarCampo(campo);
    });

    // 2. Enquanto escreve/muda (input), se já tiver erro, revalida para o limpar assim que corrigir
    //(input) oras ki nu sta na skrive, si teni erro, djuntu ku kel if kin npoi la, js ta fika ta analiza
    //  cada entrada di infromacons ki nu poi ti ki erro sai 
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
//=========================================================================================================
function atualizarPreco() {
    const adultoss = Number(campoAdultos.value);
    const criancass = Number(campoCriancas.value);
    
    // Se estiver vazio, não for número, ou ultrapassar 10 pessoas, mostra "-"
    if (campoCriancas.value === "" || campoAdultos.value === "" || isNaN(adultoss) || isNaN(criancass) || !Number.isInteger(adultoss) || !Number.isInteger(criancass) || (criancass + adultoss > 10) || adultoss < 1 || criancass < 0) {
        elementoTotal.textContent = "—";
        return;
    }
    
    // Cálculo base: Adultos a 2500$00 e Crianças a 1500$00
    let total = (adultoss * 2500) + (criancass * 1500);
    const totalPessoas = criancass + adultoss;

    // Se o total de pessoas for 5 ou mais, aplica 10% de desconto (multiplica por 0.9)
    if (totalPessoas >= 5) {
        total = total * 0.9;
    }
    
    elementoTotal.textContent = Math.round(total);
}

// Ligamos a função aos inputs para atualizar sempre que mudarem os números (FICA FORA DA FUNÇÃO!)
campoAdultos.addEventListener("input", atualizarPreco);
campoCriancas.addEventListener("input", atualizarPreco);
//=========================================================================================================
//=================Kel parti li ta sirbi pa conta caracters ki sta na comentario!!!========================
const campoComentarios = document.querySelector("#comentarios");
const paragrafoContador = document.querySelector("#contador");

campoComentarios.addEventListener("input", () => {
    const tamanhoAtual = campoComentarios.value.length;
    paragrafoContador.textContent = `${tamanhoAtual}/200 caracteres`;
});
//=========================================================================================================
//=========================================================================================================


/*=====Kel parti li ta sirbi pa oras ki bu ta manda formulario, js por traz de pagina ta Se a tua função de
validação detetar algum erro (ou seja, retornar false), o código para logo ali e o formulário não é enviado.
Se estiver tudo certo, ele segue e mostra a mensagem de sucesso na consola
*/



/*formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    console.log("Formulario enviado com Sucesso!!!");
});*/
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    // Calcula o total final para guardar no objeto
    const adultos = Number(campoAdultos.value);
    const criancas = Number(campoCriancas.value);
    let totalCalculado = (adultos * 2500) + (criancas * 1500);
    if ((adultos + criancas) >= 5) {
        totalCalculado = totalCalculado * 0.9;
    }
    totalCalculado = Math.round(totalCalculado);

    // 1. Cria o objeto com os dados da inscrição
    const novaInscricao = {
        nome: campoNome.value,
        email: campoEmail.value,
        telefone: campoTelefone.value,
        data: campoData.value,
        adultos: adultos,
        criancas: criancas,
        totalPessoas: adultos + criancas,
        encontro: campoEncontro.value,
        comentarios: campoComentarios.value,
        total: totalCalculado
    };

    // Acrescenta ao array de inscrições
    listaInscricoesArray.push(novaInscricao);

    // 2. Mostra a lista atualizada
    renderizarInscricoes();

    // 5. Mostra a mensagem de sucesso
    divMensagem.textContent = `Obrigado, ${campoNome.value}! A inscrição foi registada.`;

    // 6. Limpa o formulário e põe o preço e o contador de volta ao estado inicial
    formulario.reset();
    elementoTotal.textContent = "—";
    paragrafoContador.textContent = "0/200 caracteres";

    console.log("Formulario enviado com Sucesso!!!");
});
