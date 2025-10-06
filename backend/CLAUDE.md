# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

NestJS backend for an Admin Dashboard application with PostgreSQL, JWT authentication, and full CRUD operations for users, products, categories, and orders.

## Development Commands

```bash
# Install dependencies
npm install

# Development mode with hot reload
npm run start:dev

# Production build
npm run build
npm run start:prod

# Run tests
npm run test
npm run test:watch
npm run test:cov

# Database operations
npm run migration:generate -- -n MigrationName
npm run migration:run
npm run migration:revert
npm run seed  # Seed database with test data

# Linting
npm run lint
npm run format
```

## Database Setup

PostgreSQL database via docker-compose:
```bash
docker-compose up -d  # Start PostgreSQL container
```

Check `.env.example` for required environment variables. Copy to `.env` and configure:
- Database credentials (PostgreSQL)
- JWT secrets (access and refresh tokens)
- CORS origins (default: http://localhost:4200)

## Architecture

### Module Structure

- **auth/**: JWT authentication (login, register, refresh token, password recovery)
- **users/**: User CRUD with roles (admin, user, guest), soft delete, pagination
- **products/**: Product management with categories, stock, pricing, status
- **categories/**: Category management with product relationships
- **orders/**: Order management with states (pending, processing, completed, cancelled)
- **dashboard/**: Statistics and analytics endpoints
- **common/**: Shared guards, decorators, interceptors, filters, pipes
- **config/**: Environment configuration (@nestjs/config)
- **database/**: TypeORM configuration and seeds

### Authentication

- JWT-based with access tokens and refresh tokens
- Protected routes use JwtAuthGuard
- Role-based authorization with roles decorator
- Default admin user: `admin@admin.com` / `Admin123!`

### Data Validation

All DTOs use class-validator and class-transformer with global validation pipe enabled.

### API Response Format

Standardized responses:
```typescript
{
  success: boolean,
  data: any,
  message: string
}
```

### Pagination

Standard query params: `?page=1&limit=10`

Applied to:
- Users list
- Products list (with category, price, name filters)
- Orders list (with status, date, user filters)

### Error Handling

Global exception filter transforms all errors into consistent format.

### Logging

Request interceptor logs all incoming requests and responses.

## Swagger Documentation

Available at `/api/docs` when server is running.

## TypeORM Relationships

- User → Orders (one-to-many)
- Product → Category (many-to-one)
- Order → User (many-to-one)
- Order → Products (many-to-many via order items)
