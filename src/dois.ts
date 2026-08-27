/**
 * Exercício 2 - Funções Genéricas com Arrays
 *
 * O genérico liga o tipo do ARGUMENTO ao tipo do RETORNO: uma lista de T
 * devolve um elemento de T.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
function primeiro<T>(lista: T[]): T {
  // Observação sobre o tsconfig deste projeto: com
  // "noUncheckedIndexedAccess": true, o acesso lista[0] tem tipo
  // T | undefined (a lista pode estar vazia). O "!" (non-null assertion)
  // mantém a assinatura do enunciado, que promete devolver T.
  return lista[0]!;
}

const x = primeiro([10, 20, 30]);
const y = primeiro(["João", "Maria", "Pedro"]);
const z = primeiro([true, false, true]);

console.log(x, y, z);

/**
 * 1) Qual é o papel do tipo genérico T na função primeiro?
 *
 * T é um parâmetro de tipo: um "espaço em branco" preenchido pelo
 * compilador a cada chamada. Ele amarra a entrada à saída — a função
 * recebe T[] e devolve T —, de modo que a mesma implementação serve
 * para listas de qualquer tipo sem perder a tipagem do elemento
 * retornado. Com valor: any[] o retorno seria any e essa informação
 * seria descartada.
 */

/**
 * 2) Quais são os tipos inferidos para x, y e z?
 *
 *      x: number      y: string      z: boolean
 *
 * Diferente do Exercício 1, aqui NÃO sobram tipos literais: o argumento
 * é um array literal, e o TypeScript alarga (widening) os literais dos
 * elementos ao inferir o tipo do array — [10, 20, 30] é number[], logo
 * T = number.
 */
const conferirX: number = x;
const conferirY: string = y;
const conferirZ: boolean = z;
console.log(conferirX, conferirY, conferirZ);

// @ts-expect-error x é number, não string: o erro aparece na compilação
const erro: string = x;
console.log(erro);

/**
 * 3) Reescreva a chamada usando a especificação explícita do tipo
 *    genérico para obter o primeiro elemento da lista de números.
 */
const xExplicito = primeiro<number>([10, 20, 30]); // number
console.log(xExplicito);

// Informar T explicitamente também passa a validar os argumentos:
// @ts-expect-error T foi fixado em number, então string[] não serve
primeiro<number>(["10", "20"]);
