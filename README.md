
# nestjs-template

Breve descrição e referência das tecnologias usadas neste template backend.

## Tecnologias principais

- NestJS — Estrutura principal do projeto (modular, baseada em decorators).
- TypeScript — Linguagem principal do código.
- TypeORM — Camada de persistência (configurada no módulo `shared/database`).
- PostgreSQL — Banco de dados recomendado (dependência `pg`).
- Passport + passport-jwt — Autenticação via JWT (estratégia `JwtStrategy`).
- @nestjs/jwt — Emissão e verificação de tokens JWT.
- bcryptjs — Hashing de senhas.
- @nestjs/config + Joi — Gerenciamento de variáveis de ambiente e validação.
- @nestjs/swagger — Documentação OpenAPI (anotações nos controllers).

## Testes

- Jest — Test runner e assertions.
- @nestjs/testing — Helpers para testes unitários e e2e.
- Supertest — Testes e2e de endpoints HTTP.

Estrutura de testes no repositório:

- Testes unitários por módulo (por exemplo: `src/modules/users/application/services/users.service.spec.ts` e `src/modules/auth/application/auth.service.spec.ts`).
- Testes e2e na pasta `test/` (por exemplo: `test/auth.e2e-spec.ts`).

## Scripts úteis (package.json)

- `npm run start` — Inicia a aplicação.
- `npm run start:dev` — Inicia em modo watch (desenvolvimento).
- `npm run build` — Compila o projeto.
- `npm test` — Roda os testes unitários com Jest.
- `npm run test:e2e` — Roda os testes e2e (usa `test/jest-e2e.json`).

## Variáveis de ambiente

O projeto usa `@nestjs/config` com validação via Joi. Variáveis esperadas (exemplo):

- NODE_ENV — `development|production|test` (default `development`)
- APP_PORT — Porta da aplicação (ex: `3000`)
- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME — Configurações do banco de dados
- JWT_SECRET — Chave secreta para assinar tokens JWT
- JWT_EXPIRATION_TIME — Tempo de expiração do token (ex: `3600s` ou `1h`)

Coloque essas variáveis em um arquivo `.env` ou injete via ambiente do container/host.

## Endpoints principais

- `POST /auth/register` — Registra um novo usuário (body: `{ email, password }`).
- `POST /auth/login` — Faz login e retorna `{ access_token, user }` (body: `{ email, password }`).
- `GET /auth/profile` — Retorna perfil do usuário autenticado. Requer header `Authorization: Bearer <token>`.

## Observações e dicas

- O módulo de autenticação (`src/modules/auth`) contém `AuthService`, `JwtStrategy` e o controller de autenticação.
- O hashing de senhas é feito com `bcryptjs` no `UsersService` antes de salvar no repositório.
- Em ambientes de CI, assegure-se de prover as variáveis de ambiente necessárias para os testes e2e ou adaptar a configuração para usar um banco em memória/mocks.

## Executando os testes localmente (Windows PowerShell)

1. Instale dependências:

```powershell
npm i
```

2. Roda todos os testes unitários:

```powershell
npm test
```

3. Roda os testes e2e:

```powershell
npm run test:e2e
```

## Próximos passos / melhorias sugeridas

- Adicionar seeders e scripts para limpar a base entre runs de e2e.
- Separar bancos de testes (ex.: usar SQLite em memória para e2e local ou um container) para testes isolados.
- Adicionar cobertura e monitoramento (ex.: configuração do Sonar/QoL checks).

---

Se quiser, eu posso também adicionar exemplos de `.env`, scripts para criar/migrar o banco, ou um workflow do GitHub Actions para rodar os testes automaticamente.
