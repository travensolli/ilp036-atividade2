/**
 * Exercício 8 - Integrando Interfaces, Classes e Restrições Genéricas
 *
 * Contrato (interface) + componente reutilizável (classe genérica) +
 * garantia mínima (restrição com extends).
 */

// ─── Código do enunciado ─────────────────────────────────────────────
interface Entidade {
  id: number;
}

class Repositorio<T extends Entidade> {
  private dados: T[] = [];

  public adicionar(item: T): void {
    this.dados.push(item);
  }

  public listar(): T[] {
    return this.dados;
  }
}

interface Aluno extends Entidade {
  nome: string;
  curso: string;
}

interface Disciplina extends Entidade {
  descricao: string;
  cargaHoraria: number;
}

const um = new Repositorio<Aluno>();
um.adicionar({
  id: 1,
  nome: "João",
  curso: "ADS",
});

console.log(um.listar());

/**
 * 1) Qual é a função da interface Entidade no código?
 *
 * Entidade é o CONTRATO MÍNIMO de tudo que pode ser guardado no
 * repositório: todo item precisa ter id: number. Ela cumpre dois papéis:
 *
 *   - como restrição do genérico, garante que qualquer T usado em
 *     Repositorio tenha identificador — é o que tornaria possível
 *     implementar métodos como buscarPorId, remover ou atualizar,
 *     porque o compilador sabe que item.id existe;
 *   - como base das demais interfaces (Aluno e Disciplina a estendem),
 *     evita repetir a declaração de id em cada modelo.
 */

/**
 * 2) Explique o significado da declaração:
 *
 *      class Repositorio<T extends Entidade>
 *
 * "Repositorio é uma classe genérica que pode trabalhar com qualquer
 * tipo T, DESDE QUE T seja compatível com Entidade (isto é, tenha ao
 * menos id: number)."
 *
 *   - T          → parâmetro de tipo, definido na instanciação
 *                  (new Repositorio<Aluno>());
 *   - extends    → restrição (constraint), não herança de classe: limita
 *                  os tipos aceitos em T;
 *   - Entidade   → o limite superior dessa restrição.
 *
 * A restrição atua nas duas direções: RESTRINGE quem pode ser T e, em
 * troca, LIBERA o corpo da classe a usar as propriedades de Entidade.
 * Ao mesmo tempo, T continua sendo o tipo concreto informado — por isso
 * listar() devolve Aluno[] (com nome e curso) e não Entidade[].
 */
const alunos: Aluno[] = um.listar();
console.log(alunos[0]?.curso);

/**
 * 3) Por que a interface Aluno pode ser usada como parâmetro genérico de
 *    Repositorio?
 *
 * Porque Aluno satisfaz a restrição: ao declarar
 * "interface Aluno extends Entidade", ela herda id: number e acrescenta
 * nome e curso. Logo Aluno é compatível com Entidade e pode ocupar o
 * lugar de T.
 *
 * Vale lembrar que o TypeScript é estruturalmente tipado: o extends na
 * declaração de Aluno documenta a intenção, mas nem seria obrigatório —
 * qualquer interface ou objeto que POSSUA id: number satisfaz a
 * restrição, tenha ou não herdado de Entidade.
 */
const dois = new Repositorio<Disciplina>();
dois.adicionar({
  id: 1,
  descricao: "Técnicas de Programação I",
  cargaHoraria: 80,
});
console.log(dois.listar());

// Estrutural: satisfaz a restrição sem declarar "extends Entidade"
interface Professor {
  id: number;
  nome: string;
}
const tres = new Repositorio<Professor>();
tres.adicionar({ id: 7, nome: "Ana Souza" });
console.log(tres.listar());

// ─── O que a restrição impede ────────────────────────────────────────

interface Curso {
  sigla: string; // sem id → não é compatível com Entidade
}

// @ts-expect-error Curso não possui id: number, logo não satisfaz a restrição
const invalido = new Repositorio<Curso>();
console.log(invalido);

const quatro = new Repositorio<Aluno>();
// @ts-expect-error o item precisa ser um Aluno completo (falta id)
quatro.adicionar({ nome: "Maria", curso: "ADS" });

// @ts-expect-error Repositorio<Aluno> não aceita uma Disciplina
quatro.adicionar({ id: 2, descricao: "Banco de Dados", cargaHoraria: 80 });
