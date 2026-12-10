Missão 4: O Relatório

Entreguem as respostas:


for ou while: Na tabuada usaram um for e no mealheiro um while. Porquê?
 Resposta: 

 - Na tabuada eu usei for porque eu sabia quantas repetições eram
 necessárias fazer, por isso que na parte da condição usei "i<=10"



do...while: Porque é que o do...while é o ciclo certo para perguntar até a resposta ser válida? 
Resposta: 

- Porque precisamos de fazer a pergunta pelo menos uma vez antes de poder testar se o valor introduzido é válido.
 O do...while executa o bloco primeiro (prompt) e só verifica a condição de repetição no final.



return: Qual é a diferença entre a mostrarTabuada, que mostra, e a somarTabuada, que devolve?
 Quando é que uma função deve devolver em vez de mostrar?
  Resposta:

- A  função mostrarTabuada() apenas escreve resultados na consola usando: "console.log"!

- A função somarTabuada() calcula o total e envia esse resultado de volta para quem a chamou através do "return"!

Ciclo infinito: O que acontecia no pedirNumeroPositivo se não tratassem o Cancelar? Porquê?
 Resposta: 
 - O programa entrava num ciclo infinito e o "prompt" voltava a abrir sem parar.
 Sem o if (entrada === null), o código tentaria converter null para número
 0 > 0 seria false (valido = false), e o while (!valido) repetiria a pergunta infinitamente.



Âmbito: Na função diasParaPoupar há uma variável total. Conseguem usá-la fora da função? Porquê? 
Resposta:

- A variável "total" foi declarada com let dentro da função diasParaPoupar, por isso ela
só existe enquanto a função está a executar!!
