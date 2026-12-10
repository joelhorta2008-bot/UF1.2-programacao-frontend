Missão 4: O Relatório


Entreguem as respostas:
Índices: Porque é que o último elemento de um array é ilhas[ilhas.length - 1] e não ilhas[ilhas.length]? O que dá ilhas[ilhas.length]? Resposta: 

- Os arrays começam no índice 0, por isso um array com length igual a 4 tem posições de 0 a 3. O último elemento está em ilhas.length - 1 (3).
 Já ilhas[ilhas.length] acede à posição 4 (fora do limite do array) e devolve undefined.


Array ou objeto: Na biblioteca, porque é que cada livro é um objeto e o conjunto dos livros é um array? Deem um exemplo vosso de uma coisa que guardariam num objeto e de outra que guardariam num array. Resposta: 

- Cada livro é um objeto porque reúne várias propriedades diferentes sobre o mesmo item (titulo, autor, ano, paginas, disponivel), e o conjunto é um array porque agrupa vários livros numa lista ordenada. Exemplo: um objeto para um aluno ({ nome: "Ana", turma: "10.º A", presente: true }) e um array para notas ([14, 16, 12]).


find e filter: Qual é a diferença entre o que devolve o find e o que devolve o filter? O que devolve o find quando não encontra nada, e porque é que a emprestar tem de verificar isso? Resposta: 

- O find devolve apenas o primeiro elemento que satisfaz a condição (ou undefined se não encontrar nada), enquanto o filter devolve um novo array com todos os elementos que passam no teste (ou [] se nenhum corresponder). A emprestar tem de verificar se o resultado é undefined antes de aceder a livro.disponivel, porque tentar ler ou alterar uma propriedade de undefined provoca um TypeError e faz o código parar.



Ciclo ou método: Na mostrarConvidados usaram um for com índice. Porque não um for...of? E na contarDisponiveis, que outra forma havia de contar, com um método do array? Resposta: 

- Na mostrarConvidados precisamos do número da posição (i + 1) para numerar a lista (1. Keila, 2. Djon...), e o for...of percorre apenas os valores sem dar diretamente o índice. Na contarDisponiveis, outra forma com método de array é usar livros.filter((livro) => livro.disponivel).length (ou livros.reduce(...)).



const: O array convidados foi criado com const, e mesmo assim o push e o splice mudaram-no. Porquê? O que acontecia se escrevessem convidados = [];? Resposta: 
- O const impede reatribuir a variável convidados a outro valor ou array, mas não impede alterar o conteúdo interno do array mutável (push e splice modificam o array em memória). Se escrevessem convidados = [];, daria um TypeError: Assignment to constant variable. porque estariam a tentar reatribuir uma constante.
