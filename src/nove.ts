/**
 * Exercício 9 - Inferência de Tipos em Genéricos
 *
 * Na maioria das chamadas não é preciso informar T: o compilador o
 * deduz a partir dos argumentos.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
function criarPar<T>(valor1: T, valor2: T): T[] {
  return [valor1, valor2];
}

const um = criarPar(10, 20);
const dois = criarPar("João", "Maria");
const tres = criarPar(true, false);

console.log(um, dois, tres);

/**
 * 1) Qual é o tipo inferido para a variável um?   → number[]
 * 2) Qual é o tipo inferido para a variável dois? → string[]
 * 3) Qual é o tipo inferido para a variável tres? → boolean[]
 */
const conferirUm: number[] = um;
const conferirDois: string[] = dois;
const conferirTres: boolean[] = tres;
console.log(conferirUm, conferirDois.join(", "), conferirTres);

// @ts-expect-error um é number[]: o compilador conhece o tipo do elemento
const erro: string = um[0];
console.log(erro);

/**
 * 4) Como o TypeScript determina automaticamente o valor de T em cada
 *    chamada?
 *
 * Por INFERÊNCIA DE ARGUMENTOS DE TIPO, feita em tempo de compilação:
 *
 *   1. o compilador compara os tipos dos argumentos com os tipos
 *      declarados dos parâmetros (aqui, valor1: T e valor2: T) e coleta
 *      os "candidatos" para T;
 *   2. como T aparece em duas posições, há dois candidatos por chamada
 *      (10 e 20; "João" e "Maria"; true e false);
 *   3. escolhe-se o melhor tipo comum entre os candidatos, alargando
 *      (widening) os tipos literais: 10 e 20 → number; "João" e "Maria"
 *      → string; true e false → boolean;
 *   4. T é substituído por esse tipo em toda a assinatura, então o
 *      retorno T[] vira number[], string[] e boolean[].
 *
 * Se os argumentos não convergirem para um único tipo, a inferência
 * falha e o compilador acusa erro — é o que garante que os dois valores
 * do par sejam sempre do mesmo tipo.
 */

// @ts-expect-error T foi inferido como number pelo 1º argumento; "vinte" não serve
const misturado = criarPar(10, "vinte");
console.log(misturado);

/**
 * Como aceitar tipos diferentes, se fosse esse o objetivo? Usando dois
 * parâmetros de tipo — aí cada um é inferido separadamente:
 */
function criarParMisto<A, B>(valor1: A, valor2: B): [A, B] {
  return [valor1, valor2];
}
const misto = criarParMisto(10, "vinte"); // [number, string]
console.log(misto);

/**
 * A inferência pode ser dispensada informando T explicitamente, o que
 * também permite ampliar o tipo de propósito:
 */
const explicito = criarPar<number>(10, 20); // number[]
const alargado = criarPar<number | string>(10, "vinte"); // (string | number)[]
console.log(explicito, alargado);
