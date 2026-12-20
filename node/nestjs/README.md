# NestJS Starter

NestJS (latest stable) with modules, controllers, providers (services), DTO validation using Zod (custom ZodValidationPipe), health module, users module, global config via zod-validated env, helmet, morgan, and CORS.

## What It Is

A production-ready NestJS boilerplate with TypeScript, featuring:
- **Modular architecture**: Separated modules for health and users
- **Zod validation**: Custom ZodValidationPipe for DTO validation
- **Environment validation**: Zod-validated environment variables
- **Security**: Helmet for security headers
- **Logging**: Morgan for request logging
- **CORS**: Enabled by default
- **Testing**: Jest for unit and e2e tests

## When to Use

- Building enterprise applications
- Prefer a framework with built-in dependency injection, modules, and decorators
- Want strong TypeScript support and excellent tooling
- Need features like guards, interceptors, and pipes out of the box

## Folder Structure

```
src/
├── config/                 # Environment configuration
│   ├── env.validation.ts   # Zod schema for env vars
│   └── env.ts              # Validation helper
├── common/                 # Shared utilities
│   ├── pipes/              # Custom pipes (ZodValidationPipe)
│   └── filters/            # Exception filters
├── health/                 # Health check module
│   ├── health.controller.ts
│   ├── health.service.ts
│   └── health.module.ts
├── users/                  # Users module
│   ├── dto/                # Data transfer objects
│   │   └── create-user.dto.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── app.module.ts           # Root module
└── main.ts                 # Application entry point
test/
└── app.e2e-spec.ts         # E2E tests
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
npm run start:dev
```

## How to Run

- **Development**: `npm run start:dev` (watch mode with hot reload)
- **Debug**: `npm run start:debug` (with debug mode)
- **Build**: `npm run build` (compiles to dist/)
- **Production**: `npm run start:prod` (runs compiled code)
- **Test**: `npm run test` (runs jest)
- **Test with coverage**: `npm run test:cov`
- **Lint**: `npm run lint` (runs eslint with auto-fix)
- **Format**: `npm run format` (runs prettier)

## How to Run Tests

Run all tests:
```bash
npm run test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:cov
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| NODE_ENV | Environment (development/production/test) | development |

## How to Add a New Module

Using the NestJS CLI (recommended):

```bash
# Generate a new module
nest g module products

# Generate a controller for the module
nest g controller products

# Generate a service for the module
nest g service products
```

Or manually:

1. Create a new folder in `src/`:
```bash
mkdir src/products
```

2. Create the module file:
```typescript
// src/products/products.module.ts
import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
```

3. Create the service:
```typescript
// src/products/products.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  findAll() {
    return [];
  }
}
```

4. Create the controller:
```typescript
// src/products/products.controller.ts
import { Controller, Get } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll() {
    return this.productsService.findAll();
  }
}
```

5. Register the module in `src/app.module.ts`:
```typescript
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    // ... other imports
    ProductsModule,
  ],
})
export class AppModule {}
```

## How to Add Zod Validation to DTOs

1. Create a Zod schema:
```typescript
// src/products/dto/create-product.dto.ts
import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
});

export type CreateProductDto = z.infer<typeof createProductSchema>;
```

2. Use the ZodValidationPipe in your controller:
```typescript
import { Controller, Post, Body } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { createProductSchema, CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
  @Post()
  create(@Body(new ZodValidationPipe(createProductSchema)) createProductDto: CreateProductDto) {
    // createProductDto is validated and typed
  }
}
```

## Docker

Build the Docker image:
```bash
docker build -t nestjs-starter .
```

Run the container:
```bash
docker run -p 3000:3000 nestjs-starter
```

## NestJS CLI Commands

```bash
# Generate a module
nest g module <name>

# Generate a controller
nest g controller <name>

# Generate a service
nest g service <name>

# Generate a DTO/interface
nest g interface <name>
nest g class <name>
```

For more information, visit the [NestJS documentation](https://docs.nestjs.com/).
