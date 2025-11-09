# Projeto Todo (Clube Certo)

README com instruções para rodar o backend (Nest + Prisma) e o frontend (Vue). Inclui explicação do comando `npx prisma db push` para criar/atualizar tabelas em um banco MySQL.

## Visão geral

Este repositório contém dois subprojetos principais:

- `backend/` — API construída com NestJS e Prisma (MySQL).
- `frontend/` — SPA construída com Vue 3.

As instruções abaixo mostram como preparar o ambiente local, gerar o cliente Prisma e montar as tabelas no MySQL usando `npx prisma db push`.

## Pré-requisitos

- Node.js (recomendado >= 20)
- npm (ou yarn/pnpm)
- MySQL (servidor em execução) — crie um banco antes de rodar `prisma db push` ou use a linha abaixo para criar um banco vazio

Exemplo (cliente MySQL):

```powershell
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS todo_db;"
```

Substitua usuário/senha conforme seu ambiente.

## Backend (Nest + Prisma)

1. Abra um terminal no diretório `backend`:

```powershell
cd C:\\desafioClubeCerto\\backend
```

2. Instale dependências:

```powershell
npm install
```

3. Crie o arquivo de variáveis de ambiente (`.env`) a partir do `example.env` e ajuste `DATABASE_URL` para apontar ao seu MySQL:

```powershell
Copy-Item .\\example.env .env
```

Exemplo de `DATABASE_URL` (MySQL):

```
DATABASE_URL="mysql://usuario:senha@localhost:3306/todo_db"
```

4. Gere o cliente Prisma:

```powershell
npx prisma generate
```

5. Montar as tabelas no banco: `npx prisma db push`

```powershell
npx prisma db push
```

6. Rodar a aplicação backend em modo desenvolvimento:

```powershell
npm run dev
```

Por padrão a aplicação usa a porta definida em `.env` (`PORT=3000` no `example.env`).

## Frontend (Vue)

1. Abra outro terminal no diretório `frontend`:

```powershell
cd C:\\desafioClubeCerto\\frontend
```

2. Instale dependências e rode em modo dev:

```powershell
npm install
npm run dev
```