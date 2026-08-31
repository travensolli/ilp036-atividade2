/**
 * Exercício 3 - Interfaces Genéricas
 *
 * Uma interface pode receber parâmetros de tipo, virando um MOLDE de
 * estrutura reaproveitável para vários tipos de dados.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
interface Caixa<T> {
  valor: T;
}

const um: Caixa<number> = {
  valor: 100,
};

const dois: Caixa<string> = {
  valor: "TypeScript",
};

const tres: Caixa<boolean> = {
  valor: true,
};

console.log(um, dois, tres);

/**
 * 1) O que representa o tipo genérico T na interface Caixa?
 *
 * T é um parâmetro de tipo da interface: um marcador que será
 * substituído por um tipo concreto no momento do uso. Caixa<T> não é um
 * tipo pronto, e sim um molde — só vira tipo de fato quando alguém
 * escreve Caixa<number>, Caixa<string> etc. Ele descreve "uma caixa que
 * guarda algo", sem fixar o que é esse algo.
 */

/**
 * 2) Qual é o tipo da propriedade valor em cada variável?
 *
 *      um.valor    → number    (Caixa<number>)
 *      dois.valor  → string    (Caixa<string>)
 *      tres.valor  → boolean   (Caixa<boolean>)
 */
const vUm: number = um.valor;
const vDois: string = dois.valor;
const vTres: boolean = tres.valor;
console.log(vUm, vDois.toUpperCase(), vTres);

/**
 * 3) Por que a mesma interface serve para números, textos e booleanos?
 *
 * Porque a interface descreve a ESTRUTURA (uma propriedade chamada
 * valor), e não o tipo do conteúdo. O tipo do conteúdo é justamente o
 * que foi parametrizado em T. Cada uso instancia o molde com um tipo
 * diferente, gerando tipos distintos e igualmente verificados:
 *
 *      Caixa<number>  ≡ { valor: number }
 *      Caixa<string>  ≡ { valor: string }
 *      Caixa<boolean> ≡ { valor: boolean }
 *
 * Isso evita ter que escrever CaixaNumero, CaixaTexto, CaixaBooleano —
 * e, ao contrário de { valor: any }, mantém a segurança de tipos.
 */

/**
 * 4) A declaração a seguir está correta ou incorreta? Justifique.
 *
 *      const quatro: Caixa<number> = { valor: "cem" };
 *
 * INCORRETA. Ao escrever Caixa<number> o parâmetro T é substituído por
 * number, e a interface passa a exigir { valor: number }. A string
 * "cem" não é atribuível a number — o fato de representar um número em
 * texto não muda nada para o compilador. Erro:
 *
 *      Type 'string' is not assignable to type 'number'.
 *
 * Correções possíveis: usar o valor numérico ({ valor: 100 }) ou mudar
 * a instanciação do genérico (Caixa<string> = { valor: "cem" }).
 */

const quatro: Caixa<number> = {
  // @ts-expect-error Caixa<number> exige valor: number, e "cem" é string
  valor: "cem",
};
console.log(quatro);

const quatroCorrigidoA: Caixa<number> = { valor: 100 };
const quatroCorrigidoB: Caixa<string> = { valor: "cem" };
console.log(quatroCorrigidoA, quatroCorrigidoB);
