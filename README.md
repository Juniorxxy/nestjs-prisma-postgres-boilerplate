
# NestJS + Prisma Template

Um template (boilerplate) robusto e pronto para produção utilizando NestJS, projetado para servir como base sólida para aplicações escaláveis. Inclui autenticação JWT, documentação automática com Swagger, integração com Prisma, arquitetura modular e infraestrutura totalmente containerizada com Docker.


## 🖥️ Tecnologias e Recursos

**Linguagem:** Javascript (Node)

**Framework:** NestJS (Node)

**ORM:** Prisma

**Banco de Dados:** PostgreSQL

**Autenticação:** JWT com Passport.js

**Segurança:** Hashing de senhas com bcrypt, Proteção de rotas via Guards, 

**Documentação:** Swagger

**Validação:** Global Pipes utilizando class-validator e class-transformer

**Infraestrutura:** Ambiente totalmente Dockerizado (Alpine Linux) com suporte completo ao Prisma.

## 🌳 Estrutura do Projeto

├── prisma/                 # Esquemas, migrations e definições do banco
├── src/
│   ├── common/             # Filtros, decorators e handlers gerais
│   ├── modules/            # Módulos de negócio (Auth, User, etc.)
│   ├── app.module.ts       # Módulo raiz do sistema
│   └── main.ts             # Inicialização (Swagger, CORS e Pipes)
├── Dockerfile              # Build da aplicação em Node/Alpine
└── docker-compose.yml      # Orquestração da aplicação + PostgreSQL

## ⬇️ Instalação

**Clone o repositório:**    

```bash
  git clone
  cd seu-repositorio
```

**Crie um arquivo .env na raiz:**

```bash
PORT=3000
DATABASE_URL="postgresql://postgres:1234@nest-db:5432/nest_db?schema=public"
JWT_SECRET="sua_chave_secreta_segura"
```

**Suba o ambiente com:**

```bash
  docker-compose up --build
```
## 📖 Documentação da API

Após o container iniciar, acesse o Swagger:

👉 http://localhost:3000/api/docs