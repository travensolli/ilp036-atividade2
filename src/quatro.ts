/**
 * Exercício 4 - Restringindo Tipos Genéricos com extends
 *
 * "extends" em generics significa RESTRIÇÃO: T pode ser qualquer tipo,
 * desde que seja compatível com o tipo indicado.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
interface TemNome {
  nome: string;
}

function exibirNome<T extends TemNome>(objeto: T): void {
  console.log(objeto.nome);
}

exibirNome({
  nome: "João",
  idade: 20,
});

exibirNome({
  nome: "Maria",
  cidade: "São Paulo",
});

/**
 * 1) Qual é o objetivo da restrição T extends TemNome?
 *
 * Garantir ao compilador que, seja qual for o tipo escolhido para T, ele
 * terá pelo menos a propriedade nome: string. Sem a restrição, T seria
 * um tipo totalmente desconhecido e objeto.nome seria erro:
 *
 *      Property 'nome' does not exist on type 'T'.
 *
 * A restrição é o meio-termo entre os dois extremos:
 *      (objeto: any)     → aceita tudo, sem nenhuma verificação;
 *      (objeto: TemNome) → verifica, mas "achata" o tipo: o retorno e o
 *                          resto do corpo enxergariam apenas nome;
 *      <T extends TemNome> → verifica E preserva o tipo concreto que foi
 *                          passado, com todas as suas propriedades.
 *
 * Aqui vale ler "extends" como "é compatível com / atende ao contrato
 * de", e não como herança de classes.
 */

/**
 * 2) Por que as duas chamadas estão corretas?
 *
 * Porque o TypeScript usa tipagem ESTRUTURAL: basta que o objeto tenha
 * a forma exigida.
 *
 *      { nome: "João",  idade: 20 }         → tem nome: string ✔
 *      { nome: "Maria", cidade: "São Paulo" } → tem nome: string ✔
 *
 * As propriedades extras (idade, cidade) não atrapalham: a restrição
 * exige "pelo menos nome", não "exatamente nome". Não há aqui a
 * verificação de excesso de propriedades porque o objeto literal é
 * inferido como T (que passa a incluir essas propriedades), e não
 * atribuído diretamente a TemNome.
 */

// T preserva o tipo concreto — as propriedades extras continuam tipadas:
function exibirNomeERetornar<T extends TemNome>(objeto: T): T {
  console.log(objeto.nome);
  return objeto;
}

const joao = exibirNomeERetornar({ nome: "João", idade: 20 });
console.log(joao.idade); // continua conhecendo idade: number

/**
 * 3) A chamada a seguir está correta ou incorreta? Justifique.
 *
 *      exibirNome({ idade: 30 });
 *
 * INCORRETA. O objeto { idade: 30 } não satisfaz a restrição
 * T extends TemNome, pois não possui a propriedade nome. Erro:
 *
 *      Argument of type '{ idade: number; }' is not assignable to
 *      parameter of type 'TemNome'.
 *      Property 'nome' is missing in type '{ idade: number; }'.
 *
 * A verificação acontece em tempo de compilação: sem a restrição, o
 * código compilaria e console.log(objeto.nome) imprimiria undefined em
 * tempo de execução.
 */

// @ts-expect-error falta a propriedade nome exigida por TemNome
exibirNome({ idade: 30 });

exibirNome({ nome: "Ana", idade: 30 }); // versão corrigida
