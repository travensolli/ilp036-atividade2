/**
 * Exercício 5 - Interfaces com Múltiplos Tipos Genéricos
 *
 * Uma interface pode declarar vários parâmetros de tipo, cada um
 * instanciado de forma independente.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
interface Par<K, V> {
  chave: K;
  valor: V;
}

const um: Par<number, string> = {
  chave: 1,
  valor: "João",
};

const dois: Par<string, boolean> = {
  chave: "admin",
  valor: true,
};

console.log(um, dois);

/**
 * 1) Qual é a função dos parâmetros genéricos K e V na interface Par?
 *
 * São dois parâmetros de tipo independentes: K (key/chave) define o tipo
 * da propriedade chave e V (value/valor) define o tipo da propriedade
 * valor. A interface descreve a ESTRUTURA "um par chave-valor" e deixa
 * os dois tipos em aberto, para serem escolhidos em cada uso.
 *
 * Como são independentes, qualquer combinação é possível:
 * Par<number, string>, Par<string, boolean>, Par<string, Usuario>...
 * A ordem importa — Par<number, string> é diferente de Par<string,
 * number>. Os nomes K e V são apenas convenção; poderiam ser A e B.
 */

/**
 * 2) Qual é o tipo de chave e valor na variável um?  → Par<number, string>
 *
 *      um.chave: number      um.valor: string
 *
 * 3) Qual é o tipo de chave e valor na variável dois? → Par<string, boolean>
 *
 *      dois.chave: string    dois.valor: boolean
 */
const chaveUm: number = um.chave;
const valorUm: string = um.valor;
const chaveDois: string = dois.chave;
const valorDois: boolean = dois.valor;
console.log(chaveUm, valorUm.toUpperCase(), chaveDois.toUpperCase(), valorDois);

/**
 * 4) A declaração a seguir está correta ou incorreta? Justifique.
 *
 *      const p3: Par<number, string> = { chave: "ABC", valor: "Maria" };
 *
 * INCORRETA. Em Par<number, string> temos K = number e V = string, logo
 * a estrutura exigida é { chave: number; valor: string }. A propriedade
 * valor está certa ("Maria" é string), mas chave recebeu a string "ABC"
 * onde se esperava um number:
 *
 *      Type 'string' is not assignable to type 'number'.
 *
 * Correções possíveis: usar uma chave numérica ({ chave: 123 }) ou
 * declarar o tipo coerente com os dados (Par<string, string>).
 */

const p3: Par<number, string> = {
  // @ts-expect-error K = number nesta instanciação, então "ABC" não serve
  chave: "ABC",
  valor: "Maria",
};
console.log(p3);

const p3CorrigidoA: Par<number, string> = { chave: 123, valor: "Maria" };
const p3CorrigidoB: Par<string, string> = { chave: "ABC", valor: "Maria" };
console.log(p3CorrigidoA, p3CorrigidoB);
