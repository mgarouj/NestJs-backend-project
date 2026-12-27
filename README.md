# NestJS backend project

A REST API I built to learn NestJS, with TypeScript, TypeORM and PostgreSQL.

## What I practiced

- Modules, controllers and services
- Saving data in PostgreSQL with TypeORM
- Validating requests with DTOs
- An API key middleware, a role guard and a response interceptor

## Routes

| Route | Storage | Methods |
|---|---|---|
| `/user` | in memory | GET, POST, PUT, DELETE |
| `/product` | PostgreSQL | GET, POST, PUT, DELETE |
| `/products` | PostgreSQL | GET, POST, PATCH, DELETE |

The `/user` routes need an `x-api-key` header. The value is in `nest-project/src/middleware/api-key.middleware.ts`. `DELETE /user/:id` also needs the header `role: admin`.

## Run

You need Node.js and a local PostgreSQL with a database called `clinic_db`. The connection settings are in `nest-project/src/app.module.ts`.

```bash
cd nest-project
npm install
npm run start:dev
```

The API runs on http://localhost:3000.

## Test

The unit tests don't need a database:

```bash
npm test
```
