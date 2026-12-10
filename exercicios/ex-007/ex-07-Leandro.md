Missão 5: O Relatório
Entreguem as respostas:
O envio sem JavaScript: O que aconteceu no passo 2 da Missão 1, à página, ao endereço e ao que tinham escrito? O que mudou no passo 5, e porquê? Resposta:

- No passo 2, ao clicar em "Inscrever" sem JavaScript, o navegador enviou o formulário mas a página recarregou, e os valores escritos nos campos desapareceram e os dados foram aparecer na parte da (URL);
No passo 5, a página deixou de recarregar, o endereço não mudou e o texto escrito manteve-se nos campos, porque o "evento.preventDefault()" cancelou o comportamento padrão de submissão do formulário.

O value: O que deu document.querySelector("#idade").value + 1 na Missão 1? Porquê? E como é que se faz a conta certa? Resposta:

- Deu "151", porque o .value de um "input" devolve sempre uma string ("15")
e o + sempre junta os dois valores.
O certo seria usar o "Number()"


Uma função por regra: As regras devolvem a mensagem de erro, em vez de a escreverem logo na página. Deem duas vantagens desta forma de trabalhar. Resposta:

- Podemos testar cada regra isoladamente na Console 
(por exemplo, validarEmail("ana@")) sem precisar de preencher o formulário.

-  A mesma função de validação serve tanto para atualizar a interface
 (validarCampo) como para calcular o preço (atualizarPreco), separando
  a lógica das regras da manipulação do DOM


A acessibilidade: O que acontece, para quem usa um leitor de ecrã, graças ao aria-describedby, ao aria-invalid e ao focus() no primeiro campo errado? Resposta:

- Quando ocorre um erro ao submeter, o focus() leva o utilizador
 diretamente ao primeiro campo inválido sem ele ter de procurar onde falhou;
O aria-invalid="true" anuncia que o campo contém um valor inválido;
E o aria-describedby faz o leitor de ecrã ler em voz alta a mensagem
 de erro associada àquele campo logo a seguir ao rótulo.


O blur e o input: Porque é que, num campo sem erro, não validamos a cada letra (evento input)? O que ia ver quem começasse a escrever o e-mail? Resposta:


- Porque validar a cada tecla antes de o utilizador terminar de escrever mostra erros prematuros e irritantes enquanto o valor ainda está incompleto. Por exemplo, ao digitar a primeira letra do e-mail (a), apareceria imediatamente o erro "Escrevam um e-mail como ana@exemplo.cv." antes mesmo de a pessoa ter tempo de escrever o @ e o resto
