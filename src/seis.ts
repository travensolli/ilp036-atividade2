/**
 * Exercício 6 - Modelando Respostas de API com Tipos Genéricos
 *
 * Um "envelope" genérico separa o que é sempre igual na resposta
 * (sucesso) do que muda a cada endpoint (dados).
 */

// ─── Código do enunciado ─────────────────────────────────────────────
interface RespostaApi<T> {
  sucesso: boolean;
  dados: T;
}

interface Usuario {
  id: number;
  nome: string;
}

interface Produto {
  codigo: number;
  descricao: string;
}

const um: RespostaApi<Usuario> = {
  sucesso: true,
  dados: {
    id: 1,
    nome: "João",
  },
};

const dois: RespostaApi<Produto> = {
  sucesso: true,
  dados: {
    codigo: 100,
    descricao: "Notebook",
  },
};

console.log(um, dois);

/**
 * 1) Qual é a função do parâmetro genérico T na interface RespostaApi?
 *
 * T representa o TIPO DA CARGA ÚTIL (payload) da resposta. A interface
 * fixa a parte comum a toda resposta da API — o campo sucesso: boolean —
 * e deixa em aberto o conteúdo de dados, que muda de endpoint para
 * endpoint. Assim um único contrato atende a todas as rotas:
 *
 *      RespostaApi<Usuario>    RespostaApi<Produto>
 *      RespostaApi<Usuario[]>  RespostaApi<null>
 *
 * A alternativa sem genérico seria dados: any (perde a verificação) ou
 * uma interface por endpoint (RespostaUsuario, RespostaProduto, ...),
 * duplicando código.
 */

/**
 * 2) Qual é o tipo de dados na variável um?   → Usuario  ({ id: number; nome: string })
 * 3) Qual é o tipo de dados na variável dois? → Produto  ({ codigo: number; descricao: string })
 */
const usuario: Usuario = um.dados;
const produto: Produto = dois.dados;
console.log(usuario.nome.toUpperCase(), produto.codigo);

/**
 * 4) A declaração a seguir está correta ou incorreta? Justifique.
 *
 *      const quatro: RespostaApi<Usuario> = {
 *        sucesso: true,
 *        dados: { codigo: 10, descricao: "Mouse" },
 *      };
 *
 * INCORRETA. Ao instanciar RespostaApi<Usuario>, T = Usuario e a
 * propriedade dados passa a exigir { id: number; nome: string }. O
 * objeto informado tem a forma de Produto: faltam id e nome, e sobram
 * codigo e descricao.
 *
 *      Type '{ codigo: number; descricao: string; }' is not assignable
 *      to type 'Usuario'.
 *      Object literal may only specify known properties...
 *
 * Como Usuario e Produto não têm nenhuma propriedade em comum, a
 * tipagem estrutural também não os considera compatíveis. Corrigir
 * significa enviar um Usuario ou trocar a instanciação para
 * RespostaApi<Produto>.
 */

const quatro: RespostaApi<Usuario> = {
  sucesso: true,
  dados: {
    // @ts-expect-error T = Usuario exige { id, nome }, e foi passado um Produto
    codigo: 10,
    descricao: "Mouse",
  },
};
console.log(quatro);

const quatroCorrigidoA: RespostaApi<Usuario> = {
  sucesso: true,
  dados: { id: 10, nome: "Mouse" },
};
const quatroCorrigidoB: RespostaApi<Produto> = {
  sucesso: true,
  dados: { codigo: 10, descricao: "Mouse" },
};
console.log(quatroCorrigidoA, quatroCorrigidoB);

/**
 * 5) Complete dados para tornar a atribuição correta.
 *
 *      RespostaApi<{ ra: number }>
 *
 * T é o tipo literal de objeto { ra: number }: dados precisa ser um
 * objeto com a propriedade ra numérica — e apenas ela, já que objetos
 * literais sofrem verificação de excesso de propriedades.
 */
const cinco: RespostaApi<{ ra: number }> = {
  sucesso: true,
  dados: { ra: 202600123 },
};
console.log(cinco);

// @ts-expect-error ra precisa ser number
const cincoInvalido: RespostaApi<{ ra: number }> = { sucesso: true, dados: { ra: "202600123" } };
console.log(cincoInvalido);

/**
 * 6) Complete dados para tornar a atribuição correta.
 *
 *      RespostaApi<{ status: "ok" | "nok" } | { valid: boolean }>
 *
 * Aqui T é uma UNIÃO (|): basta satisfazer INTEGRALMENTE um dos lados.
 * Duas respostas são igualmente válidas:
 *
 *      { status: "ok" }    ou    { status: "nok" }    → lado esquerdo
 *      { valid: true }     ou    { valid: false }     → lado direito
 *
 * Note que status é uma união de tipos literais: só aceita exatamente
 * "ok" ou "nok" — nem "OK", nem qualquer outra string.
 */
const seis: RespostaApi<{ status: "ok" | "nok" } | { valid: boolean }> = {
  sucesso: true,
  dados: { status: "ok" },
};

const seisAlternativa: RespostaApi<{ status: "ok" | "nok" } | { valid: boolean }> = {
  sucesso: true,
  dados: { valid: true },
};
console.log(seis, seisAlternativa);

const seisInvalido: RespostaApi<{ status: "ok" | "nok" } | { valid: boolean }> = {
  sucesso: true,
  // @ts-expect-error "sim" não pertence à união literal "ok" | "nok"
  dados: { status: "sim" },
};
console.log(seisInvalido);

/**
 * 7) Complete dados para tornar a atribuição correta.
 *
 *      RespostaApi<{ status: "ok" | "nok" } & { valid: boolean }>
 *
 * Agora T é uma INTERSEÇÃO (&): o objeto precisa satisfazer os DOIS
 * tipos ao mesmo tempo, ou seja, ter status e valid juntos.
 *
 *      &  → exige todas as propriedades de todos os tipos combinados
 *      |  → exige atender integralmente a pelo menos um dos tipos
 */
const sete: RespostaApi<{ status: "ok" | "nok" } & { valid: boolean }> = {
  sucesso: true,
  dados: { status: "ok", valid: true },
};
console.log(sete);

const seteInvalido: RespostaApi<{ status: "ok" | "nok" } & { valid: boolean }> = {
  sucesso: true,
  // @ts-expect-error na interseção não basta um lado: falta a propriedade valid
  dados: { status: "nok" },
};
console.log(seteInvalido);
