# ts-core Starter

Express + TypeScript with a traditional layered structure. Perfect for small to medium applications.

## What It Is

A production-ready Express.js boilerplate with TypeScript, organized in a traditional layered architecture:
- **config**: Environment configuration with Zod validation
- **controllers**: Request handlers
- **routes**: Route definitions
- **services**: Business logic
- **models**: TypeScript interfaces/types
- **middlewares**: Express middleware functions
- **utils**: Utility functions

## When to Use

- Small to medium-sized applications
- Quick prototyping
- When you prefer a simple, traditional layered architecture
- When you're new to TypeScript and want to start simple

## Folder Structure

```
src/
├── config/          # Environment configuration
├── controllers/     # Request handlers
├── routes/         # Route definitions
├── services/       # Business logic
├── models/         # TypeScript interfaces/types
├── middlewares/    # Express middleware
├── utils/          # Utility functions
└── index.ts        # Application entry point
tests/
└── health.test.ts  # Sample test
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

## How to Add a New Route

1. Create a model in `src/models/`:
```typescript
export interface UserResponse {
  id: string;
  name: string;
}
```

2. Create a service in `src/services/`:
```typescript
export class UserService {
  getUser(id: string): UserResponse {
    return { id, name: 'John Doe' };
  }
}
export const userService = new UserService();
```

3. Create a controller in `src/controllers/`:
```typescript
import { Request, Response } from 'express';
import { userService } from '../services/user.service';

export const userController = (req: Request, res: Response): void => {
  const user = userService.getUser(req.params.id);
  res.json(user);
};
```

4. Add the route in `src/routes/index.ts`:
```typescript
import { userController } from '../controllers/user.controller';

router.get('/users/:id', userController);
```

## Docker

Build the Docker image:
```bash
docker build -t ts-core-starter .
```

Run the container:
```bash
docker run -p 3000:3000 ts-core-starter
```
