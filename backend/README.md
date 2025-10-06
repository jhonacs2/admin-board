# Admin Dashboard API

A complete NestJS backend application for an Admin Dashboard with JWT authentication, CRUD operations, and comprehensive statistics.

## Features

- **Authentication & Authorization**
  - JWT-based authentication (Access & Refresh tokens)
  - Role-based access control (Admin, User, Guest)
  - Password recovery functionality

- **User Management**
  - Full CRUD operations
  - User roles and permissions
  - Soft delete functionality
  - Pagination and search

- **Product Management**
  - Product CRUD with categories
  - Stock management
  - Price and image handling
  - Advanced filtering (by category, price range, name)

- **Order Management**
  - Order creation and tracking
  - Order status workflow (pending, processing, completed, cancelled)
  - Filtering by status, user, and date range

- **Dashboard Statistics**
  - Total users, products, and orders
  - Sales analytics
  - Top-selling products
  - Sales trends by month
  - User growth metrics

## Tech Stack

- **Framework:** NestJS
- **Database:** PostgreSQL with TypeORM
- **Authentication:** JWT with Passport
- **Validation:** class-validator & class-transformer
- **Documentation:** Swagger/OpenAPI
- **Environment Config:** @nestjs/config

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v15 or higher)
- npm or yarn

## Installation

1. **Clone the repository**

```bash
cd backend
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres123
DB_DATABASE=admin_dashboard

JWT_ACCESS_SECRET=your-access-secret
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRATION=7d

CORS_ORIGIN=http://localhost:4200
```

4. **Start PostgreSQL with Docker**

```bash
docker-compose up -d
```

5. **Run database seeder**

```bash
npm run seed
```

This will create:
- Admin user: `admin@admin.com` / `Admin123!`
- Test users and sample data

## Running the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

The API will be available at `http://localhost:3000`

## API Documentation

Swagger documentation is available at: `http://localhost:3000/api/docs`

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Project Structure

```
src/
├── auth/              # Authentication module
├── users/             # User management
├── products/          # Product management
├── categories/        # Category management
├── orders/            # Order management
├── dashboard/         # Statistics and analytics
├── common/            # Shared resources
│   ├── decorators/    # Custom decorators
│   ├── guards/        # Auth guards
│   ├── interceptors/  # Logging interceptor
│   ├── filters/       # Exception filters
│   └── dto/           # Common DTOs
├── config/            # Configuration files
└── database/          # Database config and seeders
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user
- `POST /auth/forgot-password` - Request password reset

### Users
- `GET /users` - Get all users (Admin only)
- `GET /users/:id` - Get user by ID
- `GET /users/profile` - Get current user profile
- `POST /users` - Create user (Admin only)
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Soft delete user (Admin only)
- `POST /users/change-password` - Change password

### Categories
- `GET /categories` - Get all categories
- `GET /categories/:id` - Get category by ID
- `POST /categories` - Create category (Admin only)
- `PATCH /categories/:id` - Update category (Admin only)
- `DELETE /categories/:id` - Delete category (Admin only)

### Products
- `GET /products` - Get all products with filters
- `GET /products/:id` - Get product by ID
- `POST /products` - Create product (Admin only)
- `PATCH /products/:id` - Update product (Admin only)
- `DELETE /products/:id` - Delete product (Admin only)

### Orders
- `GET /orders` - Get all orders with filters
- `GET /orders/:id` - Get order by ID
- `POST /orders` - Create order
- `PATCH /orders/:id` - Update order status (Admin only)
- `DELETE /orders/:id` - Delete order (Admin only)

### Dashboard
- `GET /dashboard/stats` - Get dashboard statistics (Admin only)

## Default Credentials

**Admin Account:**
- Email: `admin@admin.com`
- Password: `Admin123!`

**Test User:**
- Email: `user1@example.com`
- Password: `User123!`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Application port | 3000 |
| NODE_ENV | Environment (development/production) | development |
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| DB_USERNAME | Database username | postgres |
| DB_PASSWORD | Database password | postgres123 |
| DB_DATABASE | Database name | admin_dashboard |
| JWT_ACCESS_SECRET | JWT access token secret | - |
| JWT_ACCESS_EXPIRATION | Access token expiration | 15m |
| JWT_REFRESH_SECRET | JWT refresh token secret | - |
| JWT_REFRESH_EXPIRATION | Refresh token expiration | 7d |
| CORS_ORIGIN | Allowed CORS origin | http://localhost:4200 |

## Database Schema

The application uses the following main entities:

- **User** - User accounts with roles
- **Category** - Product categories
- **Product** - Products with pricing and stock
- **Order** - Customer orders
- **OrderItem** - Order line items

## License

This project is [MIT licensed](LICENSE).
