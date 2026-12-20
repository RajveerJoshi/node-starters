# ts-modular Starter

Express + TypeScript with a feature/module-based structure. Each module is self-contained with its own controller, service, routes, model, validation, and tests.

## What It Is

A production-ready Express.js boilerplate with TypeScript, organized in a feature/module-based architecture:
- **config/**: Environment configuration with Zod validation
- **shared/**: Shared utilities and middlewares
- **modules/**: Feature modules (each with controller, service, routes, model, validation)

## When to Use

- Medium to large applications
- When you want clear feature boundaries and module isolation
- When your team is growing and you need better code organization
- When you want each feature to have its own controller, service, routes, model, validation, and tests

## Folder Structure

```
src/
├── config/              # Environment configuration
├── shared/              # Shared utilities and middlewares
│   ├── middlewares/     # Express middleware
│   └── utils/           # Utility functions
├── modules/             # Feature modules
│   └── health/          # Example module
│       ├── controller.ts
│       ├── service.ts
│       ├── routes.ts
│       ├── model.ts
│       └── validation.ts
└── index.ts             # Application entry point
tests/
└── health.test.ts       # Sample test
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Start the development server:
```bash
npm run dev
```

## How to Run

- **Development**: `npm run dev` (uses tsx watch for hot reload)
- **Build**: `npm run build` (compiles TypeScript to dist/)
- **Production**: `npm run start` (runs compiled code)
- **Test**: `npm run test` (runs vitest)
- **Lint**: `npm run lint` (runs eslint)
- **Format**: `npm run format` (runs prettier)

## How to Run Tests

```bash
npm run test
```

For watch mode:
```bash
npm run test:watch
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| NODE_ENV | Environment (development/production/test) | development |

## How to Add a New Module

1. Create a new module folder in `src/modules/`:
```bash
mkdir -p src/modules/users
```

2. Create the module files:
```typescript
// src/modules/users/model.ts
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
}
```

```typescript
// src/modules/users/validation.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});
```

```typescript
// src/modules/users/service.ts
import { User, CreateUserInput } from './model';

export class UserService {
  private users: User[] = [];

  create(input: CreateUserInput): User {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...input,
    };
    this.users.push(user);
    return user;
  }

  findById(id: string): User | undefined {
    return this.users.find((u) => u.id === id);
  }
}

export const userService = new UserService();
```

```typescript
// src/modules/users/controller.ts
import { Request, Response } from 'express';
import { userService } from './service';
import { createUserSchema } from './validation';

export const userController = {
  create: (req: Request, res: Response): void => {
    const input = createUserSchema.parse(req.body);
    const user = userService.create(input);
    res.status(201).json(user);
  },
  findById: (req: Request, res: Response): void => {
    const user = userService.findById(req.params.id);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(user);
  },
};
```

```typescript
// src/modules/users/routes.ts
import { Router } from 'express';
import { userController } from './controller';

const router = Router();

router.post('/users', userController.create);
router.get('/users/:id', userController.findById);

export default router;
```

3. Register the routes in `src/index.ts`:
```typescript
import userRoutes from './modules/users/routes';

app.use('/', userRoutes);
```

4. Create a test file in `tests/users.test.ts`:
```typescript
import { describe, it, expect } from 'vitest';
import request from 'supertest';
// ... set up your test app

describe('Users Module', () => {
  it('should create a user', async () => {
    const response = await request(app)
      .post('/users')
      .send({ name: 'John Doe', email: 'john@example.com' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('John Doe');
  });
});
```

## Docker

Build the Docker image:
```bash
docker build -t ts-modular-starter .
```

Run the container:
```bash
docker run -p 3000:3000 ts-modular-starter
```
