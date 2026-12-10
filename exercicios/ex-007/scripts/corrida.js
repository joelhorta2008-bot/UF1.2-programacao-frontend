// ==========================================================================
// Ficha 7: As Inscrições na Corrida da Baía
// ==========================================================================

const IDADE_MINIMA = 10;
const IDADE_MAXIMA = 80;
const IDADE_MINIMA_10KM = 16; // o percurso de 10 km é só a partir desta idade
const IDADE_MEIO_PRECO = 18; // abaixo desta idade, paga-se metade

// O preço de cada percurso, em escudos (a chave é o value da <option>)
const PRECOS = {
  "5 km": 300,
  "10 km": 500,
};

const inscritos = []; // as inscrições feitas, pela ordem
let proximoDorsal = 101; // o número do dorsal da próxima inscrição

// Escrevam o vosso código por baixo desta linha
//=============Seletores e campos validos=================================================
const formulario = document.querySelector("#inscricao");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoIdade = document.querySelector("#idade");
const campoPercurso = document.querySelector("#percurso");
const campoTelefone = document.querySelector("#telefone");
const campoRegulamento = document.querySelector("#regulamento");

const elementoPreco = document.querySelector("#preco");
const elementoMensagem = document.querySelector("#mensagem");
const listaInscritos = document.querySelector("#lista-inscritos");
const semInscritos = document.querySelector("#sem-inscritos");

const camposValidados = [
  campoNome,
  campoEmail,
  campoIdade,
  campoPercurso,
  campoTelefone,
  campoRegulamento,
];

//=======================Funcoes de validacao================================================


function validarNome(valor) {
  const limpo = valor.trim();
  if (limpo.length < 3) {
    return "Escrevam o nome (pelo menos 3 letras).";
  }
  return "";
}

function validarEmail(valor) {
  const limpo = valor.trim();
  if (limpo === "") {
    return "Escrevam o e-mail.";
  }

  const temEspacos = /\s/.test(limpo);
  const posArroba = limpo.indexOf("@");
  const temArroba = posArroba !== -1;
  const arrobaNoInicio = posArroba === 0;
  const arrobaNoFim = posArroba === limpo.length - 1;
  const maisDeUmArroba = limpo.indexOf("@", posArroba + 1) !== -1;

  if (temEspacos || !temArroba || arrobaNoInicio || arrobaNoFim || maisDeUmArroba) {
    return "Escrevam um e-mail como ana@exemplo.cv.";
  }

  return "";
}

function validarIdade(valor) {
  const limpo = valor.trim();
  if (limpo === "") {
    return "A idade tem de ser um número inteiro de 10 a 80.";
  }

  const numero = Number(limpo);
  if (!Number.isInteger(numero) || numero < IDADE_MINIMA || numero > IDADE_MAXIMA) {
    return "A idade tem de ser um número inteiro de 10 a 80.";
  }

  return "";
}

function validarPercurso(percurso, idade) {
  if (percurso === "") {
    return "Escolham o percurso.";
  }

  const idadeLimpa = idade.trim();
  if (percurso === "10 km" && idadeLimpa !== "") {
    const idadeNum = Number(idadeLimpa);
    if (Number.isInteger(idadeNum) && idadeNum < IDADE_MINIMA_10KM) {
      return "O percurso de 10 km é só a partir dos 16 anos.";
    }
  }

  return "";
}

function validarTelefone(valor) {
  const limpo = valor.trim();
  if (limpo.length !== 7) {
    return "O telefone tem de ter 7 algarismos.";
  }

  for (const digito of limpo) {
    if (digito < "0" || digito > "9") {
      return "O telefone só pode ter algarismos.";
    }
  }

  return "";
}

function validarRegulamento(marcado) {
  if (!marcado) {
    return "Para se inscreverem, têm de aceitar o regulamento.";
  }
  return "";
}
//=======================================================================
//=========================validacao de campo===========================

function validarCampo(campo) {
  let erro = "";

  if (campo.id === "nome") {
    erro = validarNome(campo.value);
  } else if (campo.id === "email") {
    erro = validarEmail(campo.value);
  } else if (campo.id === "idade") {
    erro = validarIdade(campo.value);
  } else if (campo.id === "percurso") {
    erro = validarPercurso(campo.value, campoIdade.value);
  } else if (campo.id === "telefone") {
    erro = validarTelefone(campo.value);
  } else if (campo.id === "regulamento") {
    erro = validarRegulamento(campo.checked);
  }

  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);
  if (paragrafoErro) {
    paragrafoErro.textContent = erro;
  }

  if (erro !== "") {
    campo.setAttribute("aria-invalid", "true");
    return false;
  }

  campo.removeAttribute("aria-invalid");
  return true;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  elementoMensagem.textContent = "";

  let primeiroInvalido = null;

  for (const campo of camposValidados) {
    const valido = validarCampo(campo);
    if (!valido && primeiroInvalido === null) {
      primeiroInvalido = campo;
    }
  }

  if (primeiroInvalido !== null) {
    primeiroInvalido.focus();
    return;
  }

  inscrever();
});

//===============================================================
for (const campo of camposValidados) {
  campo.addEventListener("blur", () => {
    validarCampo(campo);
  });

  campo.addEventListener("input", () => {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }

    if (campo.id === "idade" && campoPercurso.getAttribute("aria-invalid") === "true") {
      validarCampo(campoPercurso);
    }
  });
}
//===================================================================

function calcularPreco(percurso, idade) {
  const precoBase = PRECOS[percurso];
  if (precoBase === undefined) {
    return null;
  }

  const idadeNum = Number(idade.trim());
  if (!Number.isInteger(idadeNum)) {
    return null;
  }

  if (idadeNum < IDADE_MEIO_PRECO) {
    return precoBase / 2;
  }

  return precoBase;
}

function atualizarPreco() {
  const percurso = campoPercurso.value;
  const idadeValida = validarIdade(campoIdade.value) === "";

  if (percurso === "" || !idadeValida) {
    elementoPreco.textContent = "—";
    return;
  }

  const preco = calcularPreco(percurso, campoIdade.value);
  elementoPreco.textContent = preco === null ? "—" : `${preco}`;
}

campoIdade.addEventListener("input", atualizarPreco);
campoPercurso.addEventListener("input", atualizarPreco);
atualizarPreco();

//====================================================================

function inscrever() {
  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const idade = Number(campoIdade.value.trim());
  const percurso = campoPercurso.value;
  const telefone = campoTelefone.value.trim();
  const preco = calcularPreco(percurso, campoIdade.value);

  const dorsalAtual = proximoDorsal;
  proximoDorsal++;

  inscritos.push({
    dorsal: dorsalAtual,
    nome,
    email,
    idade,
    percurso,
    telefone,
    preco,
  });

  desenharInscritos();
  elementoMensagem.textContent = `Inscrição feita! ${nome} tem o dorsal ${dorsalAtual}.`;
  formulario.reset();
  atualizarPreco();
}

function desenharInscritos() {
  listaInscritos.textContent = "";
  semInscritos.hidden = inscritos.length > 0;

  for (let i = 0; i < inscritos.length; i++) {
    const inscrito = inscritos[i];

    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = `Dorsal ${inscrito.dorsal}: ${inscrito.nome}, ${inscrito.percurso} (${inscrito.preco} escudos)`;

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.className = "botao botao-secundario";
    botaoRemover.textContent = "Remover";
    botaoRemover.setAttribute("aria-label", `Remover a inscrição de ${inscrito.nome}`);

    botaoRemover.addEventListener("click", () => {
      inscritos.splice(i, 1);
      elementoMensagem.textContent = `A inscrição de ${inscrito.nome} foi removida.`;
      desenharInscritos();
    });

    item.append(texto, " ", botaoRemover);
    listaInscritos.append(item);
  }
}

desenharInscritos();
