// ==========================================================================
// A Hiace para o Interior / Café Morabeza - Menu Rápido (9 Itens)
// ==========================================================================

const DESCONTO_CARTAO = 5;

const menu = [
  { codigo: 1, nome: "Café Expresso", preco: 50, disponivel: true },
  { codigo: 2, nome: "Chá", preco: 80, disponivel: true },
  { codigo: 3, nome: "Capuccino", preco: 120, disponivel: true },
  { codigo: 4, nome: "Latte", preco: 150, disponivel: false },
  { codigo: 5, nome: "Café com Leite", preco: 90, disponivel: true },
  { codigo: 6, nome: "Café Americano", preco: 90, disponivel: true },
  { codigo: 7, nome: "Meia de Leite", preco: 100, disponivel: true },
  { codigo: 8, nome: "Chocolate Quente", preco: 140, disponivel: true },
  { codigo: 9, nome: "Sumo de Manga Natural", preco: 200, disponivel: true }
];

const dados = fetch("../dados/menu.json").then(
  (resposta) => {
    if(resposta.ok){
      return resposta.json()
    }
  }
);

console.log(`${dados}`);

function procurarProduto(menu, codigo) {
  return menu.find((item) => item.codigo === Number(codigo));
}

function textoMenu() {
  const opcoes = menu.map((item) => `${item.codigo} - ${item.nome} (${item.preco}CVE)`);
  return `Escolha um produto digitando o codigo:\n${opcoes.join("\n")}\nOu digite 0 para terminar o pedido`;
}

function pedirQuantidade(produto) {
  let quantidade = 0;
  do {
    const resposta = prompt(`Insira a quantidade do ${produto.nome}:`);
    if (resposta == 0 || resposta === null) {
      return 0;
    }
    quantidade = Number(resposta);
  } while (isNaN(quantidade) || quantidade < 1);
  return quantidade;
}

function acrescentarAoPedido(pedido, produto, quantidade) {
  const itemPedido = pedido.find((item) => item.codigo === produto.codigo);
  if (!itemPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    itemPedido.quantidade += quantidade;
    pedido.splice(pedido.indexOf(itemPedido), 1, itemPedido);
  }
}

function calcularTotal(pedido) {
  let total = 0;
  for (let i = 0; i < pedido.length; i++) {
    total += pedido[i].preco * pedido[i].quantidade;
  }
  return total;
}

function mostrarTalao(pedido, desconto) {
  console.log("=======Café Morabeza=======");
  for (const itemPedido of pedido) {
    console.log(`${itemPedido.nome} \n \t
            ${itemPedido.quantidade} x ${itemPedido.preco} 
            \t \t ${itemPedido.preco * itemPedido.quantidade}CVE`);
  }
  let subtotal = calcularTotal(pedido);
  console.log(`Subtotal: ${subtotal}CVE`);
  if (desconto > 0) {
    const totalAPagar = subtotal - (subtotal * (desconto / 100));
    console.log(`Desconto: ${desconto}%`);
    console.log(`Total a pagar: ${totalAPagar}CVE`);
  } else {
    console.log(`Total a pagar: ${subtotal}CVE`);
  }
}

const listaTalao = document.querySelector("#lista-talao");
const textoTotal = document.querySelector("#total");
const semPedido = document.querySelector("#sem-pedido");
const aviso = document.querySelector("#aviso");
const botaoLimpar = document.querySelector("#limpar");
const pesquisa = document.querySelector("#pesquisa");


const CAMPOS_DE_ESCREVER = [
    "INPUT",
    "TEXTAREA",
    "SELECT"
];

pesquisa.addEventListener("input", desenharMenu);

const pedido = [];
let codigo = prompt(textoMenu());
while (codigo !== "0" && codigo !== null) {
  const produto = procurarProduto(menu, Number(codigo));
  if (!produto) {
    console.log(`O produto com o codigo ${codigo} nao existe!\nInsira um codigo valido!!!`);
  } else {
    const quantidade = pedirQuantidade(produto);
    if (quantidade > 0) {
      acrescentarAoPedido(pedido, produto, quantidade);
    }
  }
  codigo = prompt(textoMenu());
}

if (pedido.length === 0) {
  console.log("Nenhum pedido registrado! Nada a pagar.");
} else {
  let cartao = Number(
    prompt(
      `Deseja aplicar desconto do cartao? \n 1 - Sim \n 2 - Nao \n Insira o codigo:`,
    ),
  );
  if (!isNaN(cartao) && cartao === 1) {
    mostrarTalao(pedido, DESCONTO_CARTAO);
  } else {
    mostrarTalao(pedido, 0);
  }
}

function criarItemMenu(produto) {
  const ajuda = document.querySelector("#ajuda");
  const itemMenu = document.createElement("li");
  const TEXTO_AJUDA = ajuda.textContent.trim();
  itemMenu.className = "produto";

  const nome = document.createElement("span");
  nome.textContent = `${produto.codigo} - ${produto.nome}`;

  const preco = document.createElement("span");
  preco.className = "preco";
  preco.textContent = `${produto.preco}CVE`;

  itemMenu.append(nome, preco);

  if (!produto.disponivel) {
    itemMenu.classList.add("esgotado");
    const etiqueta = document.createElement("span");
    etiqueta.classList = "etiqueta";
    etiqueta.textContent = "Esgotado";
    itemMenu.append(etiqueta);
  }

  const botaoPedir = document.createElement("button");
  botaoPedir.type = "button";
  botaoPedir.textContent = "Pedir";
  botaoPedir.className = "botao";
  botaoPedir.disabled = !produto.disponivel;
  botaoPedir.addEventListener("click", () => {
    pedir(produto.codigo, 1);
  });

  itemMenu.addEventListener("mouseenter", () => {
    itemMenu.classList.add("destaque");
    if (produto.disponivel) {
      ajuda.textContent = `Pressiona a tecla "${produto.codigo}" para pedir o produto "${produto.nome}"`;
    } else {
      ajuda.textContent = `O produto "${produto.nome}" esta esgotado`;
    }
  });

  itemMenu.addEventListener("mouseleave", () => {
    itemMenu.classList.remove("destaque");
    ajuda.textContent = TEXTO_AJUDA;
  });

  itemMenu.append(botaoPedir);
  return itemMenu;
}

function desenharMenu() {
  const listMenu = document.querySelector("#lista-menu");
  listMenu.innerHTML = "";
  const textoPesquisa = pesquisa.value.trim().toLowerCase();
  const menuFiltrado = menu.filter((item) =>
    item.nome.toLowerCase().includes(textoPesquisa),
  );

  if (menuFiltrado.length === 0) {
    mostrarAviso("Nenhum Produto corresponde ao Texto Pesquisado");
    return;
  }

  for (const item of menuFiltrado) {
    listMenu.appendChild(criarItemMenu(item));
  }
}

desenharMenu();

botaoLimpar.addEventListener("click", limparTalao);

function mostrarAviso(mensagem) {
  aviso.textContent = mensagem;
  aviso.hidden = mensagem === "";
}

function desenharTalao() {
  listaTalao.innerHTML = "";
  semPedido.hidden = pedido.length > 0;
  botaoLimpar.disabled = pedido.length === 0;

  for (const itemPedido of pedido) {
    const itemTalao = document.createElement("li");
    itemTalao.textContent = `${itemPedido.quantidade} x ${itemPedido.nome}: ${itemPedido.quantidade * itemPedido.preco}CVE`;

    const menos = criarBotaoTalao("-", "menos", itemPedido.codigo, "Diminuir Quantidade");
    const mais = criarBotaoTalao("+", "mais", itemPedido.codigo, "Aumentar Quantidade");

    itemTalao.append(menos, mais);
    listaTalao.append(itemTalao);
  }
  textoTotal.textContent = calcularTotal(pedido);
}

listaTalao.addEventListener("click", (event) => {
  const acao = event.target.dataset.acao;
  const codigo = event.target.dataset.codigo;

  if (acao === "mais") {
    pedir(Number(codigo), 1);
  } else if (acao === "menos") {
    tirarUm(Number(codigo));
  }
});

function pedir(codigo, quantidade) {
  const produto = procurarProduto(menu, codigo);
  if (!produto) {
    mostrarAviso(`O produto com o codigo ${codigo} nao existe!!!`);
    return;
  }
  if (!produto.disponivel) {
    mostrarAviso(`O produto com o codigo ${codigo} nao esta disponivel!!!`);
    return;
  }
  mostrarAviso("");
  const linhaPedido = pedido.find((item) => item.codigo === codigo);

  if (!linhaPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    linhaPedido.quantidade += quantidade;
    pedido.splice(pedido.indexOf(linhaPedido), 1, linhaPedido);
  }
  desenharTalao();
}

function limparTalao() {
  pedido.splice(0, pedido.length);
  desenharTalao();
}

// Atalhos de teclado exatos de 1 a 9
document.addEventListener("keydown", (event) => {
    if(CAMPOS_DE_ESCREVER.includes(event.target.tagName)){
        return;
    }
  switch (event.key) {
    case "1": pedir(1, 1); break;
    case "2": pedir(2, 1); break;
    case "3": pedir(3, 1); break;
    case "4": pedir(4, 1); break;
    case "5": pedir(5, 1); break;
    case "6": pedir(6, 1); break;
    case "7": pedir(7, 1); break;
    case "8": pedir(8, 1); break;
    case "9": pedir(9, 1); break;
    case "Escape":
      limparTalao();
      break;
    default:
      break;
  }
});

function criarBotaoTalao(simbolo, acao, codigo, descricao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = simbolo;
  botao.className = "botao botao-pequeno";
  botao.setAttribute("aria-label", descricao);
  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;
  return botao;
}

function tirarUm(codigo) {
  const itemPedido = pedido.find((pedido) => pedido.codigo === codigo);
  if (!itemPedido || itemPedido.quantidade === 1) {
    return;
  }
  itemPedido.quantidade -= 1;
  mostrarAviso("");
  desenharTalao();
}