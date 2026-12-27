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

## How a request moves through the app

```mermaid
flowchart LR
    client([Client]) -->|/user| key[API key middleware]
    key -->|DELETE| role[Role guard]
    key --> userPipe[Validation pipe]
    role --> userPipe
    userPipe --> user[UserController] --> userService[UserService] --> memory[(In memory)]
    client -->|/product, /products| productPipe[Validation pipe]
    productPipe --> product[Product controllers] --> productService[Product services] --> db[(PostgreSQL)]
```

On the way back, an interceptor puts every successful response in the same shape.

## Example

Create a user:

```bash
curl -X POST http://localhost:3000/user \
  -H "x-api-key: secret-key-123" \
  -H "Content-Type: application/json" \
  -d '{"name": "Sara", "email": "sara@example.com"}'
```

```json
{
  "statusCode": 201,
  "success": true,
  "message": "Request successful",
  "data": { "id": 3, "name": "Sara", "email": "sara@example.com" }
}
```

With a name that is too short and a bad email, the DTO rejects it:

```json
{
  "message": [
    "name must be longer than or equal to 3 characters",
    "email must be an email"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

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
