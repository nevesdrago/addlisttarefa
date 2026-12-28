# Lista de Tarefas — Next.js 15 & Testes Unitários

Aplicação simples de listagem e adição de tarefas desenvolvida com Next.js 15 (App Router) e TypeScript, com testes unitários utilizando Jest e React Testing Library.

## Funcionalidades

- Listagem inicial de tarefas carregadas no servidor a partir de dados locais simulados (`data/tarefas.ts`).
- Adição de novas tarefas por meio do formulário controlado `<NovaTarefa />`, com validação para impedir envios vazios ou apenas com espaços.
- Contagem dinâmica de tarefas usando o hook personalizado `useContadorDeTarefas`.
- Testes unitários cobrindo o hook isolado (`renderHook`), o componente de formulário e a renderização/interação da página principal.

## Pré-requisitos

- Node.js e npm instalados no computador.

## Instalação

Clone o repositório, entre na pasta do projeto e instale as dependências exatamente como registradas no `package-lock.json`:

```bash
npm ci
```

## Executando a Aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, acesse `http://localhost:3000` no navegador.

Para gerar e rodar a versão de produção:

```bash
npm run build
npm start
```

## Executando os Testes

- **Modo interativo (`watch`):** executa o Jest e continua observando alterações nos arquivos:

  ```bash
  npm test
  ```

- **Execução única (CI):** executa toda a suíte uma vez e encerra o processo:

  ```bash
  npm run test:ci
  ```

- **Relatório de cobertura (opcional):**

  ```bash
  npx jest --coverage
  ```

Os testes cobrem:
- `tests/useContadorDeTarefas.test.ts`: contagem com lista vazia, lista preenchida e atualização via `rerender`.
- `tests/NovaTarefa.test.tsx`: renderização, rejeição de campo vazio ou só com espaços, limpeza do erro ao digitar e envio válido com `.trim()`.
- `tests/page.test.tsx`: renderização assíncrona de `Home()` com as tarefas locais, validação de erro e atualização do contador ao adicionar nova tarefa.