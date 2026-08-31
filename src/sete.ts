/**
 * Exercício 7 - Classes Genéricas
 *
 * Assim como interfaces, classes podem ser parametrizadas por tipo: uma
 * única classe atende a vários tipos de dados sem recorrer a any.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
class Caixa<T> {
  private valor: T;

  constructor(valor: T) {
    this.valor = valor;
  }

  public obterValor(): T {
    return this.valor;
  }
}

interface Pessoa {
  nome: string;
  idade: number;
}

interface Produto {
  codigo: number;
  descricao: string;
}

const um = new Caixa<Pessoa>({
  nome: "Ana",
  idade: 21,
});

const dois = new Caixa<Produto>({
  codigo: 12,
  descricao: "PC",
});

console.log(um.obterValor(), dois.obterValor());

/**
 * 1) Qual é a função do parâmetro genérico T na classe Caixa?
 *
 * T parametriza a classe inteira: é o tipo do atributo privado valor,
 * do parâmetro do construtor e do retorno de obterValor(). O tipo é
 * definido no momento da instanciação (new Caixa<Pessoa>(...)) e vale
 * para todos os membros daquela instância, mantendo-os coerentes entre
 * si.
 *
 * É o que permite reutilizar a mesma classe para qualquer tipo sem
 * perder a verificação: com private valor: any, obterValor() devolveria
 * any e o compilador deixaria de checar o uso do resultado.
 */

/**
 * 2) Qual é o tipo do atributo valor na variável um?   → Pessoa
 * 3) Qual é o tipo do atributo valor na variável dois? → Produto
 *
 * Consequentemente um.obterValor() devolve Pessoa e dois.obterValor()
 * devolve Produto. Note que Caixa<Pessoa> e Caixa<Produto> são tipos
 * DIFERENTES e não são intercambiáveis.
 */
const pessoa: Pessoa = um.obterValor();
const produto: Produto = dois.obterValor();
console.log(pessoa.nome.toUpperCase(), produto.descricao);

// @ts-expect-error Caixa<Pessoa> não é atribuível a Caixa<Produto>
const trocaInvalida: Caixa<Produto> = um;
console.log(trocaInvalida);

/**
 * 4) A declaração a seguir está correta ou incorreta? Justifique.
 *
 *      const quatro = new Caixa<number>(100);
 *
 * CORRETA. T não está restrito por nenhum extends, então aceita
 * qualquer tipo — inclusive primitivos. Com T = number o construtor
 * exige um number, e 100 satisfaz a exigência. O tipo resultante é
 * Caixa<number> e quatro.obterValor() devolve number.
 *
 * Aliás, o argumento de tipo poderia até ser omitido: em
 * new Caixa(100) o compilador infere T = number a partir do argumento.
 */
const quatro = new Caixa<number>(100);
const quatroInferido = new Caixa(100); // Caixa<number> por inferência
const soma: number = quatro.obterValor() + quatroInferido.obterValor();
console.log(soma);

// @ts-expect-error com T = number o construtor não aceita string
const quatroInvalido = new Caixa<number>("100");
console.log(quatroInvalido);

/**
 * 5) Complete o código para satisfazer as restrições do tipo T.
 *
 *      new Caixa<{ status: "ok" | "nok" } & { valid: boolean }>(...)
 *
 * T é uma INTERSEÇÃO: o argumento precisa atender aos dois tipos ao
 * mesmo tempo, ou seja, ter status (limitado aos literais "ok" ou
 * "nok") E valid: boolean.
 */
const cinco = new Caixa<{ status: "ok" | "nok" } & { valid: boolean }>({
  status: "ok",
  valid: true,
});
console.log(cinco.obterValor());

// @ts-expect-error a interseção também exige a propriedade valid
const cincoInvalido = new Caixa<{ status: "ok" | "nok" } & { valid: boolean }>({
  status: "nok",
});
console.log(cincoInvalido);
