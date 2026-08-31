/**
 * Exercício 10 - Funções Genéricas com Retorno em Tupla
 *
 * Mesmo padrão do useState do React: a função devolve um par
 * [leitor, atualizador] tipado pelo genérico.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
function criarEstado<T>(valorInicial: T): [() => T, (novoValor: T) => void] {
  let valor = valorInicial;

  function obterValor(): T {
    return valor;
  }

  function atualizar(novoValor: T): void {
    valor = novoValor;
  }

  return [obterValor, atualizar];
}

const [nome, setNome] = criarEstado("Ana");
const [idade, setIdade] = criarEstado(20);
console.log(`Antes: ${nome()}, ${idade()}`);
setNome("Ana Silva");
setIdade(21);
console.log(`Após: ${nome()}, ${idade()}`);

/**
 * 1) Qual é a função do parâmetro genérico T na função criarEstado?
 *
 * T representa o tipo do ESTADO armazenado. Ele é inferido a partir de
 * valorInicial e amarra as três pontas da função: o valor guardado, o
 * retorno do leitor (() => T) e o parâmetro do atualizador
 * ((novoValor: T) => void). Com isso, um estado criado a partir de uma
 * string só pode ser lido como string e só pode ser atualizado com
 * string — sem que a função precise saber, de antemão, quais tipos
 * existirão.
 */

/**
 * 2) Por que o retorno foi definido como a tupla
 *    [() => T, (novoValor: T) => void]?
 *
 * Porque a função precisa devolver DUAS coisas de tipos diferentes, em
 * ordem fixa. A tupla é um array de tamanho e tipos conhecidos, então o
 * compilador sabe que:
 *
 *      posição 0 → () => T              (função que lê o valor)
 *      posição 1 → (novoValor: T) => void (função que atualiza o valor)
 *
 * Um array comum não serviria: o tipo seria a união dos dois elementos
 * (Array<(() => T) | ((v: T) => void)>) e as posições perderiam a
 * identidade. A tupla também é o que faz a desestruturação funcionar
 * corretamente — e permite escolher livremente os nomes das variáveis,
 * como em [nome, setNome], exatamente como no useState do React.
 */

/**
 * 3) Qual é o tipo inferido para nome e setNome?  → criarEstado("Ana")
 *
 *      nome:    () => string
 *      setNome: (novoValor: string) => void
 *
 * 4) Qual é o tipo inferido para idade e setIdade? → criarEstado(20)
 *
 *      idade:    () => number
 *      setIdade: (novoValor: number) => void
 */
const conferirNome: () => string = nome;
const conferirSetNome: (novoValor: string) => void = setNome;
const conferirIdade: () => number = idade;
const conferirSetIdade: (novoValor: number) => void = setIdade;
console.log(conferirNome(), conferirIdade());
conferirSetNome("Ana Souza");
conferirSetIdade(22);

/**
 * 5) Por que as chamadas nome() e idade() são necessárias para obter os
 *    valores armazenados?
 *
 * Porque nome e idade NÃO são os valores: são as funções obterValor
 * devolvidas na posição 0 da tupla. O valor em si vive na variável
 * "valor" declarada dentro de criarEstado — uma variável local capturada
 * por closure pelas duas funções retornadas, e inacessível de fora.
 *
 * Se a função devolvesse o valor diretamente (e não um leitor), teríamos
 * apenas uma CÓPIA do conteúdo no momento da criação: como string e
 * number são tipos primitivos (copiados por valor), essa cópia jamais
 * refletiria as atualizações feitas por setNome/setIdade. Chamar nome()
 * lê o estado ATUAL da closure a cada invocação — por isso o segundo
 * console.log mostra "Ana Silva" e 21.
 *
 * Sem os parênteses, o que se obtém é a própria função:
 *      console.log(nome);    // [Function: obterValor]
 *      console.log(nome());  // "Ana Silva"
 */
console.log(nome, typeof nome); // a função em si
console.log(nome()); // o valor atual do estado

// Cada chamada de criarEstado cria uma closure independente:
const [contador, setContador] = criarEstado(0);
setContador(contador() + 1);
setContador(contador() + 1);
console.log(`Contador: ${contador()}`); // 2, sem afetar os outros estados

// ─── O que a tipagem do estado impede ────────────────────────────────

// @ts-expect-error T = string neste estado: não aceita number
setNome(42);

// @ts-expect-error T = number neste estado: não aceita string
setIdade("vinte e um");

// Em tempo de execução nada impede a atribuição — a proteção é do
// compilador, e por isso as duas linhas acima são erro de compilação:
console.log(`Estado corrompido (só compila com @ts-expect-error): ${nome()}, ${idade()}`);
