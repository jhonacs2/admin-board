# Prompt para Crear Frontend Angular 12 - Admin Dashboard

Crea un proyecto frontend en Angular 12 que se conecte con el backend NestJS descrito a continuación.

## Descripción General del Backend

El backend es una API REST desarrollada con NestJS que incluye:
- Autenticación JWT (access y refresh tokens)
- CRUD completo de usuarios, productos, categorías y órdenes
- Sistema de roles (admin, user, guest)
- Dashboard con estadísticas
- PostgreSQL como base de datos
- Swagger disponible en `/api/docs`

## Requisitos del Proyecto Angular 12

### 1. Configuración Inicial

```bash
# Crear proyecto Angular 12
ng new admin-dashboard-frontend --routing --style=scss
cd admin-dashboard-frontend

# Dependencias principales
npm install @angular/material@12 @cdk/layout@12
npm install @ngrx/store@12 @ngrx/effects@12 @ngrx/store-devtools@12
npm install chart.js ng2-charts
npm install jwt-decode
npm install ngx-toastr
```

**Configuración de entorno:**
- Puerto de desarrollo: 4200
- URL del backend: `http://localhost:3000`
- CORS habilitado en backend para `http://localhost:4200`

### 2. Estructura del Proyecto

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   ├── auth.guard.ts          // Protección de rutas autenticadas
│   │   │   └── role.guard.ts          // Protección basada en roles
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts    // Agregar JWT token a headers
│   │   │   ├── error.interceptor.ts   // Manejo global de errores
│   │   │   └── loading.interceptor.ts // Indicador de carga global
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── token.service.ts       // Manejo de tokens JWT
│   │   │   └── api.service.ts         // Servicio base para HTTP
│   │   └── models/
│   │       ├── user.model.ts
│   │       ├── auth.model.ts
│   │       └── api-response.model.ts
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   └── auth-routing.module.ts
│   │   ├── dashboard/
│   │   │   ├── dashboard.component.ts  // Gráficos y estadísticas
│   │   │   └── widgets/                // Componentes de tarjetas
│   │   ├── users/
│   │   │   ├── user-list/
│   │   │   ├── user-form/
│   │   │   ├── user-detail/
│   │   │   └── services/user.service.ts
│   │   ├── products/
│   │   │   ├── product-list/
│   │   │   ├── product-form/
│   │   │   ├── product-detail/
│   │   │   └── services/product.service.ts
│   │   ├── categories/
│   │   │   ├── category-list/
│   │   │   ├── category-form/
│   │   │   └── services/category.service.ts
│   │   └── orders/
│   │       ├── order-list/
│   │       ├── order-detail/
│   │       ├── order-form/
│   │       └── services/order.service.ts
│   │
│   ├── shared/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── sidebar/
│   │   │   │   ├── header/
│   │   │   │   └── footer/
│   │   │   ├── table/                 // Tabla reutilizable con paginación
│   │   │   ├── confirm-dialog/
│   │   │   └── loading-spinner/
│   │   ├── pipes/
│   │   │   ├── date-format.pipe.ts
│   │   │   └── currency-format.pipe.ts
│   │   └── directives/
│   │       └── has-role.directive.ts  // Mostrar/ocultar por rol
│   │
│   ├── store/                         // NgRx State Management
│   │   ├── auth/
│   │   ├── users/
│   │   ├── products/
│   │   └── app.state.ts
│   │
│   └── environments/
│       ├── environment.ts             // apiUrl: 'http://localhost:3000'
│       └── environment.prod.ts
```

## 3. Modelos TypeScript Basados en el Backend

### User Model
```typescript
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest'
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}
```

### Product Model
```typescript
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  image?: string;
  isActive: boolean;
  categoryId: string;
  category?: Category;
  createdAt: Date;
  updatedAt: Date;
}
```

### Category Model
```typescript
export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Order Model
```typescript
export enum OrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  product?: Product;
}

export interface Order {
  id: string;
  userId: string;
  user?: User;
  status: OrderStatus;
  total: number;
  items: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}
```

### API Response Model
```typescript
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: {
    data: T[];
    total: number;
    page: number;
    limit: number;
  };
  message: string;
}
```

## 4. Endpoints del Backend a Consumir

### Authentication (`/auth`)
- `POST /auth/register` - Registrar usuario
  - Body: `{ email, password, firstName, lastName }`
- `POST /auth/login` - Iniciar sesión
  - Body: `{ email, password }`
  - Response: `{ user, accessToken, refreshToken }`
- `POST /auth/refresh` - Refrescar token
  - Body: `{ refreshToken }`
- `POST /auth/logout` - Cerrar sesión (requiere Bearer token)
- `POST /auth/forgot-password` - Recuperar contraseña
  - Body: `{ email }`

### Users (`/users`) - Requiere autenticación
- `GET /users?page=1&limit=10` - Listar usuarios (paginado)
- `GET /users/:id` - Obtener usuario por ID
- `POST /users` - Crear usuario (solo admin)
  - Body: `{ email, password, firstName, lastName, role? }`
- `PATCH /users/:id` - Actualizar usuario
  - Body: `{ firstName?, lastName?, role? }`
- `DELETE /users/:id` - Eliminar usuario (soft delete, solo admin)
- `PATCH /users/:id/change-password` - Cambiar contraseña
  - Body: `{ currentPassword, newPassword }`

### Products (`/products`)
- `GET /products?page=1&limit=10&categoryId=&minPrice=&maxPrice=&name=` - Listar productos
- `GET /products/:id` - Obtener producto por ID
- `POST /products` - Crear producto (requiere autenticación)
  - Body: `{ name, description?, price, stock, categoryId, image?, isActive? }`
- `PATCH /products/:id` - Actualizar producto
- `DELETE /products/:id` - Eliminar producto

### Categories (`/categories`)
- `GET /categories` - Listar todas las categorías
- `GET /categories/:id` - Obtener categoría por ID
- `POST /categories` - Crear categoría (requiere autenticación)
  - Body: `{ name, description? }`
- `PATCH /categories/:id` - Actualizar categoría
- `DELETE /categories/:id` - Eliminar categoría

### Orders (`/orders`) - Requiere autenticación
- `GET /orders?page=1&limit=10&status=&userId=&startDate=&endDate=` - Listar órdenes
- `GET /orders/:id` - Obtener orden por ID
- `POST /orders` - Crear orden
  - Body: `{ items: [{ productId, quantity }] }`
- `PATCH /orders/:id` - Actualizar orden
  - Body: `{ status? }`
- `DELETE /orders/:id` - Eliminar orden

### Dashboard (`/dashboard`) - Requiere autenticación admin
- `GET /dashboard/stats` - Obtener estadísticas generales

## 5. Características Principales a Implementar

### Autenticación y Autorización
1. **Login/Register:** Formularios reactivos con validación
2. **JWT Storage:** Guardar accessToken y refreshToken en localStorage
3. **Auto-refresh:** Interceptor que refresca el token automáticamente antes de expirar
4. **Logout:** Limpiar tokens y redirigir a login
5. **Guards:**
   - `AuthGuard` para rutas protegidas
   - `RoleGuard` para rutas de admin
6. **Forgot Password:** Formulario de recuperación

### Dashboard (Solo Admin)
1. **Tarjetas de estadísticas:**
   - Total de usuarios
   - Total de productos
   - Total de órdenes
   - Ingresos totales
2. **Gráficos con Chart.js:**
   - Órdenes por estado (pie chart)
   - Ventas por mes (line chart)
   - Productos más vendidos (bar chart)

### Gestión de Usuarios (Solo Admin)
1. **Lista de usuarios:**
   - Tabla con paginación
   - Búsqueda y filtros
   - Acciones: ver, editar, eliminar
   - Indicador de rol (badge colorido)
2. **Formulario de usuario:**
   - Crear/editar usuario
   - Validación de email único
   - Selector de rol
3. **Cambio de contraseña:** Modal separado

### Gestión de Productos
1. **Lista de productos:**
   - Cards o tabla con imagen, nombre, precio, stock
   - Filtros: categoría, rango de precio, nombre
   - Paginación
   - Badge de estado (activo/inactivo)
2. **Formulario de producto:**
   - Upload de imagen (opcional)
   - Selector de categoría
   - Validación de precio y stock
   - Toggle activo/inactivo

### Gestión de Categorías
1. **Lista simple:** Tabla o cards
2. **Modal de creación/edición:** Formulario simple
3. **Validación:** Nombre único

### Gestión de Órdenes
1. **Lista de órdenes:**
   - Tabla con número de orden, usuario, total, estado, fecha
   - Filtros: estado, rango de fechas, usuario
   - Paginación
   - Color por estado
2. **Detalle de orden:**
   - Información del usuario
   - Lista de items (producto, cantidad, precio)
   - Total calculado
   - Cambio de estado (select)

### Componentes Compartidos
1. **Layout:**
   - Sidebar con navegación
   - Header con perfil de usuario y logout
   - Footer
2. **Tabla genérica:** Componente reutilizable con:
   - Paginación
   - Sorting
   - Acciones personalizables
3. **Confirm Dialog:** Para confirmaciones de eliminación
4. **Loading Spinner:** Indicador global
5. **Toastr:** Notificaciones de éxito/error

### Interceptores
1. **AuthInterceptor:** Agregar `Authorization: Bearer {token}` a todas las peticiones
2. **ErrorInterceptor:**
   - Capturar error 401 y redirigir a login
   - Mostrar toastr con mensaje de error
3. **LoadingInterceptor:** Mostrar/ocultar spinner global

## 6. Validaciones y Manejo de Errores

### Validaciones de Formularios
- Email: formato válido
- Password: mínimo 6 caracteres
- Campos requeridos: marca visual
- Mensajes de error descriptivos

### Manejo de Errores del Backend
El backend devuelve errores en formato:
```typescript
{
  statusCode: number,
  message: string | string[],
  error: string
}
```

Mostrar mensajes de error en:
- Toastr para errores globales
- Bajo los campos del formulario para errores de validación

## 7. Estilos y UI/UX

### Angular Material Components
- **Material Theme:** Indigo-Pink o personalizado
- **Componentes a usar:**
  - MatTable, MatPaginator, MatSort
  - MatFormField, MatInput, MatSelect
  - MatButton, MatIcon
  - MatCard
  - MatDialog
  - MatSnackBar o ngx-toastr
  - MatSidenav para layout
  - MatToolbar para header
  - MatBadge para roles y estados

### Diseño Responsivo
- Mobile-first approach
- Breakpoints: móvil, tablet, desktop
- Sidebar colapsable en móvil

### Paleta de Colores Sugerida
- Primary: Azul (#3f51b5)
- Accent: Rosa (#e91e63)
- Success: Verde (#4caf50)
- Warning: Naranja (#ff9800)
- Danger: Rojo (#f44336)

## 8. NgRx State Management (Opcional pero Recomendado)

### Store Structure
```typescript
{
  auth: {
    user: User | null,
    accessToken: string | null,
    refreshToken: string | null,
    loading: boolean,
    error: string | null
  },
  users: {
    list: User[],
    selected: User | null,
    pagination: { page, limit, total },
    loading: boolean,
    error: string | null
  },
  products: { ... },
  categories: { ... },
  orders: { ... }
}
```

### Actions
- `[Auth] Login`, `[Auth] Login Success`, `[Auth] Login Failure`
- `[Users] Load Users`, `[Users] Load Users Success`
- Similar para productos, categorías, órdenes

### Effects
- Llamadas HTTP asíncronas
- Navegación después de login/logout
- Mostrar toastr en success/error

## 9. Rutas y Navegación

```typescript
const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule),
        canActivate: [RoleGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'users',
        loadChildren: () => import('./features/users/users.module').then(m => m.UsersModule),
        canActivate: [RoleGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'products',
        loadChildren: () => import('./features/products/products.module').then(m => m.ProductsModule)
      },
      {
        path: 'categories',
        loadChildren: () => import('./features/categories/categories.module').then(m => m.CategoriesModule)
      },
      {
        path: 'orders',
        loadChildren: () => import('./features/orders/orders.module').then(m => m.OrdersModule)
      }
    ]
  },
  { path: '**', redirectTo: '/dashboard' }
];
```

## 10. Configuración Adicional

### environment.ts
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
  tokenKey: 'access_token',
  refreshTokenKey: 'refresh_token'
};
```

### proxy.conf.json (para desarrollo)
```json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

Ejecutar: `ng serve --proxy-config proxy.conf.json`

## 11. Testing

### Unit Tests
- Componentes principales
- Servicios
- Guards e interceptores
- Pipes

### E2E Tests
- Flujo de login
- CRUD de usuarios
- CRUD de productos

## 12. Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
ng serve
# o con proxy
ng serve --proxy-config proxy.conf.json

# Build producción
ng build --prod

# Tests
ng test
ng e2e

# Linting
ng lint
```

## 13. Credenciales por Defecto

Para hacer login inicial:
- **Email:** admin@admin.com
- **Password:** Admin123!
- **Rol:** admin

## 14. Funcionalidades Extras (Opcionales)

1. **Exportar a Excel/PDF:** Lista de productos, órdenes
2. **Búsqueda avanzada:** Con múltiples filtros
3. **Perfil de usuario:** Editar datos propios, cambiar avatar
4. **Notificaciones en tiempo real:** WebSockets para nuevas órdenes
5. **Modo oscuro:** Toggle de tema
6. **Internacionalización (i18n):** Inglés/Español
7. **Drag & Drop:** Para reordenar productos o categorías
8. **Analytics:** Integrar Google Analytics

## 15. Consideraciones Finales

- **Seguridad:** Nunca exponer tokens en consola o errores
- **Performance:** Lazy loading de módulos, OnPush change detection
- **Accesibilidad:** Labels en formularios, alt en imágenes, navegación con teclado
- **SEO:** Meta tags (aunque es admin panel privado)
- **Documentación:** README con instrucciones de instalación y uso

---

**Nota:** Este prompt está diseñado para generar un frontend completo y funcional que consume la API REST del backend NestJS descrito en CLAUDE.md. Asegúrate de tener el backend corriendo en `http://localhost:3000` antes de probar el frontend.
