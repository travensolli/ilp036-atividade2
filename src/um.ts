/**
 * Exercício 1 - Introdução aos Tipos Genéricos
 *
 * Generics permitem escrever uma função reutilizável SEM abrir mão da
 * verificação estática de tipos, que é justamente o que o "any" desliga.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
function identidadeAny(valor: any): any {
  return valor;
}

const aAny = identidadeAny(10);
const bAny = identidadeAny("Olá");
const cAny = identidadeAny(true);

console.log(aAny, bAny, cAny);

/**
 * 1) Qual é o problema de utilizar any na função identidade?
 *
 * O any desliga a verificação de tipos nas duas pontas:
 *   - no PARÂMETRO: qualquer valor é aceito, sem checagem;
 *   - no RETORNO: o resultado também é any, então a relação entre o que
 *     entra e o que sai da função se perde.
 *
 * Consequências práticas:
 *   - aAny é any (e não number), logo o compilador libera QUALQUER
 *     operação sobre ele, inclusive aAny.toUpperCase() — que compila,
 *     mas quebra em tempo de execução;
 *   - o editor perde o autocomplete e a documentação do tipo;
 *   - o erro só aparece no runtime, e não na compilação.
 */

// Demonstração: o erro passa pelo compilador e estoura só em execução.
try {
  aAny.toUpperCase(); // compila (aAny é any), mas 10 não tem toUpperCase
} catch (erro) {
  console.log("Erro em tempo de execução:", (erro as Error).message);
}

/**
 * 2) Reescreva a função, na notação arrow function, com um genérico T.
 */
const identidade = <T>(valor: T): T => valor;

const a = identidade(10);
const b = identidade("Olá");
const c = identidade(true);

console.log(a, b, c);

/**
 * 3) Quais são os tipos inferidos para a, b e c?
 *
 * Conceitualmente: number, string e boolean.
 *
 * Com precisão (verificado no compilador): como as variáveis são const,
 * o valor nunca muda e o TypeScript preserva o TIPO LITERAL inferido
 * para T:
 *      a: 10        b: "Olá"       c: true
 *
 * Esses tipos literais são subtipos de number, string e boolean. Se as
 * variáveis fossem declaradas com let, o compilador alargaria (widening)
 * para os tipos base:
 *      let a = identidade(10);   // number
 *
 * Também é possível fixar o tipo explicitamente na chamada:
 *      const aExplicito = identidade<number>(10); // number
 */
let aLet = identidade(10); // number (widening por ser let)
const aExplicito = identidade<number>(10); // number (tipo informado)
const testeNumber: number = a; // o literal 10 é atribuível a number

// @ts-expect-error o tipo de "a" é o literal 10, então 20 não é atribuível
const outro: typeof a = 20;

console.log(aLet, aExplicito, testeNumber, outro);

/**
 * 4) Por que a versão genérica é mais segura do que a versão com any?
 *
 * Porque o genérico PRESERVA o tipo em vez de descartá-lo. T funciona
 * como um parâmetro de tipo: o compilador o preenche com o tipo do
 * argumento em cada chamada e devolve exatamente esse mesmo tipo.
 *
 *   any  → "não verifique nada"        (perde a informação de tipo)
 *   T    → "verifique, seja qual for"  (mantém a informação de tipo)
 *
 * Resultado: operações inválidas passam a ser erro de COMPILAÇÃO, o
 * autocomplete continua funcionando e a função segue reutilizável para
 * qualquer tipo.
 */

try {
  // @ts-expect-error com generics o erro é detectado em tempo de compilação
  identidade(10).toUpperCase();
} catch (erro) {
  // Em JavaScript não existe verificação de tipos em tempo de execução:
  // a linha acima continua no código compilado e ainda quebra aqui. A
  // diferença é que agora o compilador AVISA antes de chegar a esse ponto.
  console.log("Mesmo erro, agora acusado na compilação:", (erro as Error).message);
}
