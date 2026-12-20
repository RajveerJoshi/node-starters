# Node.js Starter Templates

A collection of production-ready Node.js/TypeScript boilerplates to jumpstart your next project.

## Quick Start

Use [degit](https://github.com/Rich-Harris/degit) to copy a template:

```bash
npx degit <username>/starter-templates/node/<template> my-app
cd my-app
npm install
npm run dev
```

Replace `<username>` with your GitHub username and `<template>` with one of:
- `ts-core`
- `ts-modular`
- `microservices`
- `nestjs`

## Template Comparison

| Template | Structure | Complexity | Best For | Scalability | Learning Curve |
|----------|-----------|------------|----------|-------------|----------------|
| ts-core | Layered (config, controllers, routes, services, models, middlewares, utils) | Low | Small to medium applications, quick prototyping | Medium | Easy |
| ts-modular | Feature/module-based (modules/user, modules/auth, shared/, config/) | Medium | Medium to large applications, clear feature boundaries | High | Medium |
| microservices | Workspaces with api-gateway, auth-service, user-service, packages/shared | High | Distributed systems, microservices architecture | Very High | Hard |
| nestjs | NestJS modules, controllers, providers, DTO validation with Zod | Medium | Enterprise applications, TypeScript-first development | Very High | Medium |

## Which Template Should I Pick?

### Choose `ts-core` if:
- You're building a small to medium-sized application
- You want a simple, traditional layered architecture
- You're new to TypeScript and want to start simple
- You need to get up and running quickly

### Choose `ts-modular` if:
- You're building a medium to large application
- You want clear feature boundaries and module isolation
- Your team is growing and you need better code organization
- You want each feature to have its own controller, service, routes, model, validation, and tests

### Choose `microservices` if:
- You're building a distributed system
- You need separate services for different domains (auth, users, etc.)
- You want to use Docker and docker-compose for orchestration
- You're comfortable with microservices architecture patterns

### Choose `nestjs` if:
- You're building an enterprise application
- You prefer a framework with built-in dependency injection, modules, and decorators
- You want strong TypeScript support and excellent tooling
- You need features like guards, interceptors, and pipes out of the box

## Templates

### ts-core
Express + TypeScript with a traditional layered structure. Perfect for small to medium applications.

### ts-modular
Express + TypeScript with a feature/module-based structure. Each module is self-contained with its own controller, service, routes, model, validation, and tests.

### microservices
A complete microservices setup using npm/pnpm workspaces with an API Gateway, Auth Service, User Service, and a shared package. Includes docker-compose.yml for local development.

### nestjs
NestJS (latest stable) with modules, controllers, providers, DTO validation using Zod (custom ZodValidationPipe), health module, users module, global config via zod-validated env, helmet, morgan, and CORS.

## Features Common to All Templates

- ✅ TypeScript
- ✅ ESLint + Prettier
- ✅ Environment variable validation with Zod
- ✅ Health check endpoint at GET /health
- ✅ Security headers (helmet)
- ✅ CORS support
- ✅ Request logging (morgan)
- ✅ Docker support (multi-stage Dockerfile)
- ✅ Testing with supertest
- ✅ Scripts: dev, build, start, test, lint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
