# NestJS Users CRUD

A minimal Users CRUD application using **NestJS + TypeORM + MySQL** with validation and Swagger docs at **/api**.

## Tech
- NestJS 10
- TypeORM 0.3
- MySQL 8 (Docker compose provided)
- class-validator / class-transformer
- Swagger via @nestjs/swagger

## Quick Start

### 1) Clone & install
```bash
npm i -g @nestjs/cli
npm install
```

### 2) MySQL
Option A: Docker (recommended for local)
```bash
docker compose up -d
```
This starts MySQL at `localhost:3306` with user/pass `nestuser/secret` and DB `nest_users_crud`.

Option B: Existing MySQL
Create a DB named `nest_users_crud` and update `.env` accordingly.

### 3) Configure env
Copy `.env.example` to `.env` and adjust if needed.

### 4) Run app
```bash
npm run start:dev
```
Visit:
- API base: http://localhost:3000/api
- Swagger UI: http://localhost:3000/api

## Endpoints
| Method | Endpoint      | Description     |
|-------:|---------------|-----------------|
| POST   | /users        | Create user     |
| GET    | /users        | Get all users   |
| GET    | /users/:id    | Get user by ID  |
| PUT    | /users/:id    | Update user     |
| DELETE | /users/:id    | Delete user     |

### Sample payloads
**Create**
```json
{ "name": "John Doe", "email": "john@example.com", "phone": "9876543210" }
```

**Update**
```json
{ "name": "Jane Doe" }
```

## Postman
Import `postman/Nest Users CRUD.postman_collection.json` and set the `baseUrl` env var to `http://localhost:3000/api`.

## Migrations
For local dev, `synchronize` is enabled via `.env`. For prod:
- Set `TYPEORM_SYNC=false`
- Generate & run migrations:
```bash
npm run migration:generate
npm run migration:run
```

## GitHub Delivery
1. Create a new repo on GitHub (private or public).
2. Push:
```bash
git init
git add .
git commit -m "feat: Nest users CRUD"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## Notes
- Global ValidationPipe is enabled (whitelist + forbidNonWhitelisted + transform).
- Standard 404 handling via `NotFoundException` from the service.
- Adjust CORS/security as needed for your environment.
