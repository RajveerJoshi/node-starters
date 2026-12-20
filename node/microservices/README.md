# Microservices Starter

A complete microservices setup using pnpm workspaces with an API Gateway, Auth Service, User Service, and a shared package. Includes docker-compose.yml for local development.

## What It Is

A production-ready microservices architecture with:
- **API Gateway** (port 3000): Entry point for all client requests
- **Auth Service** (port 3001): Handles authentication and authorization
- **User Service** (port 3002): Manages user data
- **Shared Package**: Common types and utilities shared across services

## When to Use

- Building a distributed system
- Need separate services for different domains (auth, users, etc.)
- Want to use Docker and docker-compose for orchestration
- Comfortable with microservices architecture patterns

## Folder Structure

```
microservices/
├── packages/
│   └── shared/              # Shared types and utilities
│       ├── src/
│       ├── package.json
│       └── tsconfig.json
├── services/
│   ├── api-gateway/         # API Gateway service
│   │   ├── src/
│   │   ├── tests/
│   │   ├── package.json
│   │   └── Dockerfile
│   ├── auth-service/        # Authentication service
│   │   ├── src/
│   │   ├── tests/
│   │   ├── package.json
│   │   └── Dockerfile
│   └── user-service/        # User service
│       ├── src/
│       ├── tests/
│       ├── package.json
│       └── Dockerfile
├── docker-compose.yml
├── package.json
└── pnpm-workspace.yaml
```

## Setup

1. Install pnpm (if not already installed):
```bash
npm install -g pnpm
```

2. Install dependencies:
```bash
pnpm install
```

3. Create `.env` files for each service (copy from `.env.example`):
```bash
cp services/api-gateway/.env.example services/api-gateway/.env
cp services/auth-service/.env.example services/auth-service/.env
cp services/user-service/.env.example services/user-service/.env
```

4. Start all services in development:
```bash
pnpm dev
```

## How to Run

### Development

Run all services in parallel:
```bash
pnpm dev
```

Run a specific service:
```bash
cd services/api-gateway
pnpm dev
```

### Production with Docker

Build and start all services:
```bash
docker-compose up --build
```

Stop all services:
```bash
docker-compose down
```

### Individual Commands

- **Build all services**: `pnpm build`
- **Test all services**: `pnpm test`
- **Lint all services**: `pnpm lint`

## How to Run Tests

Test all services:
```bash
pnpm test
```

Test a specific service:
```bash
cd services/auth-service
pnpm test
```

## Environment Variables

### API Gateway
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| NODE_ENV | Environment | development |
| AUTH_SERVICE_URL | Auth service URL | http://localhost:3001 |
| USER_SERVICE_URL | User service URL | http://localhost:3002 |

### Auth Service
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3001 |
| NODE_ENV | Environment | development |

### User Service
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3002 |
| NODE_ENV | Environment | development |

## How to Add a New Service

1. Create a new service directory:
```bash
mkdir -p services/new-service/src
mkdir -p services/new-service/tests
```

2. Create `package.json` (similar to other services):
```json
{
  "name": "new-service",
  "version": "1.0.0",
  "main": "dist/index.js",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "test": "vitest",
    "lint": "eslint . --ext .ts"
  },
  "dependencies": {
    "express": "^4.18.2",
    "dotenv": "^16.3.1",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "morgan": "^1.10.0",
    "zod": "^3.22.4",
    "@microservices/shared": "workspace:*"
  },
  "devDependencies": {
    "typescript": "^5.3.3",
    "@types/express": "^4.17.21",
    "@types/cors": "^2.8.17",
    "@types/morgan": "^1.9.9",
    "@types/node": "^20.10.6",
    "eslint": "^8.56.0",
    "@typescript-eslint/eslint-plugin": "^6.17.0",
    "@typescript-eslint/parser": "^6.17.0",
    "prettier": "^3.1.1",
    "tsx": "^4.7.0",
    "vitest": "^1.1.0",
    "supertest": "^6.3.3",
    "@types/supertest": "^6.0.2"
  }
}
```

3. Create `tsconfig.json`, `.env.example`, `.gitignore`, `Dockerfile`, `.eslintrc.json`, `.prettierrc` (copy from existing services)

4. Create your service code in `src/`

5. Add the service to `docker-compose.yml`:
```yaml
new-service:
  build: ./services/new-service
  ports:
    - "3003:3003"
  environment:
    - PORT=3003
    - NODE_ENV=production
```

6. Install dependencies:
```bash
pnpm install
```

## Docker

Each service has its own Dockerfile. To build and run all services:

```bash
docker-compose up --build
```

To build a specific service:
```bash
cd services/api-gateway
docker build -t api-gateway .
```
