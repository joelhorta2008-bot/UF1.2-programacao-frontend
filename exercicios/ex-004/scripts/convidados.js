// ==========================================================================
// A Lista de Convidados
// ==========================================================================

// Os convidados que já confirmaram (não mudem esta linha)
const convidados = ["Keila", "Djon", "Mariana", "Edson", "Lina", "Dulce"];

// Escrevam o vosso código por baixo desta linha

function mostrarConvidados(){ 

    for (let i = 0; i < convidados.length; i++){
        
    console.log(`${i + 1}. ${convidados[i]}`);

    }
    
    console.log(`Total: ${convidados.length} convidados`);
        
}

function formatarNome(texto) {
  const limpo = texto.trim();

  if (limpo === "") {
    return "";
  }

  const primeiraLetra = limpo.slice(0, 1).toUpperCase();
  const resto = limpo.slice(1).toLowerCase();

  return `${primeiraLetra}${resto}`;
}
function convidar(nome) {
  const nomeFormatado = formatarNome(nome);

  if (nomeFormatado === "") {
    console.log("Escrevam um nome.");
    return;
  }

  if (convidados.includes(nomeFormatado)) {
    console.log(`${nomeFormatado} já está na lista.`);
    return;
  }

  convidados.push(nomeFormatado);
  console.log(`${nomeFormatado} foi convidado(a).`);
}
function desconvidar(nome) {
  const nomeFormatado = formatarNome(nome);
  const indice = convidados.indexOf(nomeFormatado);

  if (indice === -1) {
    console.log(`${nomeFormatado} não está na lista.`);
    return;
  }

  convidados.splice(indice, 1);
  console.log(`${nomeFormatado} saiu da lista.`);
}
function comecamPor(letra) {
  const alvo = letra.trim().toLowerCase();

  if (alvo === "") {
    return [];
  }

  return convidados.filter((nome) => nome.toLowerCase().startsWith(alvo));
}