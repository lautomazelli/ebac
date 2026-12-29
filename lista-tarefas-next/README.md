# Lista de Tarefas - Next.js

Aplicação de gerenciamento de tarefas desenvolvida como atividade prática da EBAC, utilizando **Next.js 15, React e TypeScript**.

## Funcionalidades

- Exibição de tarefas iniciais carregadas por uma função assíncrona.
- Adição de novas tarefas por formulário controlado.
- Validação para impedir o cadastro de tarefas vazias.
- Limpeza automática do campo após adicionar uma tarefa.
- Marcação de tarefas como concluídas ou pendentes.
- Exclusão de tarefas.
- Mensagem personalizada quando a lista fica vazia.
- Contador dinâmico de tarefas totais e pendentes.
- Hook personalizado `useContadorDeTarefas`.

## Tecnologias utilizadas

- Next.js 15
- React 19
- TypeScript
- Jest
- React Testing Library
- Testing Library Jest DOM

## Testes automatizados

Os testes foram desenvolvidos com Jest e React Testing Library.

São contemplados:

- Testes do componente `NovaTarefa`.
- Validação do formulário e submissão de tarefas.
- Testes do componente `ListaTarefas`.
- Marcação e exclusão de tarefas.
- Exibição da mensagem de lista vazia.
- Testes do hook `useContadorDeTarefas`.
- Testes da página principal e renderização das tarefas iniciais.

**Resultados:** 13 testes aprovados em 5 suítes.

**Cobertura geral de instruções:** 90,24%.

## Como executar o projeto

Clone o repositório:

```bash
git clone https://github.com/lautomazelli/ebac.git
```

Entre na pasta do projeto:

```bash
cd ebac/lista-tarefas-next
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse http://localhost:3000.

## Outros comandos

Executar os testes:

```bash
npm test
```

Gerar relatório de cobertura:

```bash
npm run test:coverage
```

Verificar o ESLint:

```bash
npm run lint
```

Gerar build de produção:

```bash
npm run build
```

## Desenvolvido por

**Laura Tomazelli**

Projeto desenvolvido como parte dos estudos de Front-end na EBAC.