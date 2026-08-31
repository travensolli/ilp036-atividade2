# Atividade 2 — Tipos genéricos em TypeScript

Dez exercícios sobre generics em TypeScript: funções, interfaces e classes parametrizadas por tipo, restrições com `extends`, múltiplos parâmetros de tipo, inferência e retorno em tupla. Cada arquivo traz o código do enunciado, a resposta escrita em comentário e chamadas executáveis que demonstram os casos válidos e os inválidos.

## O que foi praticado

- Diferença entre `any`, que desliga a verificação, e um parâmetro de tipo `T`, que preserva o tipo de entrada no retorno.
- Funções genéricas sobre arrays e com dois parâmetros de tipo (`<A, B>`), devolvendo uma tupla `[A, B]`.
- Interfaces genéricas (`Caixa<T>`, `Par<K, V>`, `RespostaApi<T>`) combinadas com união e interseção para modelar respostas de API.
- Restrições com `extends` (`T extends TemNome`) para exigir propriedades mínimas sem perder o tipo concreto.
- Classes genéricas e um repositório em memória `Repositorio<T extends Entidade>` que reúne interface, classe e restrição.
- Inferência dos argumentos de tipo a partir dos valores passados, sem escrever `<T>` na chamada.
- Retorno em tupla no padrão do `useState` do React: `criarEstado<T>` devolve `[() => T, (novoValor: T) => void]`.
- Compilação em modo estrito (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`).

## Exercícios

| # | Tema | Executar |
| --- | --- | --- |
| 1 | `any` × genérico (`T`) em arrow function | `npm run um` |
| 2 | Funções genéricas com arrays | `npm run dois` |
| 3 | Interfaces genéricas | `npm run tres` |
| 4 | Restrições com `extends` | `npm run quatro` |
| 5 | Interfaces com múltiplos parâmetros de tipo (`K`, `V`) | `npm run cinco` |
| 6 | Respostas de API genéricas com união e interseção | `npm run seis` |
| 7 | Classes genéricas | `npm run sete` |
| 8 | Repositório genérico que integra interfaces, classe e restrição | `npm run oito` |
| 9 | Inferência de tipos em genéricos, inclusive com dois parâmetros de tipo | `npm run nove` |
| 10 | Função genérica com retorno em tupla, no padrão `useState` | `npm run dez` |

## Como as respostas são verificadas

O projeto compila sem nenhum erro, e isso faz parte da resposta. As declarações e chamadas inválidas estão marcadas com `// @ts-expect-error`: se alguma delas passasse a compilar, o próprio TypeScript acusaria erro. Assim o compilador prova que aquelas linhas são de fato inválidas.

## Como executar

Requisitos: Node.js 18 ou superior e npm.

```bash
npm install
npm run um
```

Cada script compila o projeto e executa o arquivo correspondente a partir de `dist/`. Troque `um` pelo número do exercício por extenso (`um`, `dois`, `tres`, `quatro`, `cinco`, `seis`, `sete`, `oito`, `nove`, `dez`). Para apenas verificar a tipagem, use `npm run build`.

## Estrutura

```
.
├── src/
│   ├── um.ts       any × genérico
│   ├── dois.ts     funções genéricas com arrays
│   ├── tres.ts     interfaces genéricas
│   ├── quatro.ts   restrições com extends
│   ├── cinco.ts    múltiplos parâmetros de tipo
│   ├── seis.ts     respostas de API genéricas
│   ├── sete.ts     classes genéricas
│   ├── oito.ts     repositório genérico
│   ├── nove.ts     inferência
│   └── dez.ts      retorno em tupla
├── package.json
├── tsconfig.json
└── README.md
```

## Contexto

Atividade 2 da disciplina Técnicas de Programação I (ILP-036), do 2º semestre do curso de Desenvolvimento de Software Multiplataforma da Fatec Jacareí.
