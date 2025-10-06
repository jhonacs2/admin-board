Prompt Mejorado para Crear Frontend Angular 12 - Admin Dashboard
Crea un proyecto frontend en Angular 12 que se conecte con el backend NestJS descrito, implementando el sistema de diseño especificado en design-system-profile.json sin usar librerías de componentes externas (no Angular Material, no PrimeNG, etc.). Todos los componentes deben construirse desde cero siguiendo el design system.
Descripción General del Backend
El backend es una API REST desarrollada con NestJS que incluye:

Autenticación JWT (access y refresh tokens)
CRUD completo de usuarios, productos, categorías y órdenes
Sistema de roles (admin, user, guest)
Dashboard con estadísticas
PostgreSQL como base de datos
Swagger disponible en /api/docs

Requisitos del Proyecto Angular 12
1. Configuración Inicial
   bash# Crear proyecto Angular 12
   ng new admin-dashboard-frontend --routing --style=scss
   cd admin-dashboard-frontend

# Dependencias principales (SIN librerías de componentes UI)
npm install chart.js
npm install jwt-decode
npm install @ngrx/store@12 @ngrx/effects@12 @ngrx/store-devtools@12
npm install lucide-angular  # Para iconos (compatible con el design system)
Configuración de entorno:

Puerto de desarrollo: 4200
URL del backend: http://localhost:3000
CORS habilitado en backend para http://localhost:4200

2. Estructura del Proyecto
   src/
   ├── app/
   │   ├── core/
   │   │   ├── guards/
   │   │   │   ├── auth.guard.ts
   │   │   │   └── role.guard.ts
   │   │   ├── interceptors/
   │   │   │   ├── auth.interceptor.ts
   │   │   │   ├── error.interceptor.ts
   │   │   │   └── loading.interceptor.ts
   │   │   ├── services/
   │   │   │   ├── auth.service.ts
   │   │   │   ├── token.service.ts
   │   │   │   ├── theme.service.ts          // Manejo dark/light mode
   │   │   │   └── api.service.ts
   │   │   └── models/
   │   │       ├── user.model.ts
   │   │       ├── product.model.ts
   │   │       ├── category.model.ts
   │   │       ├── order.model.ts
   │   │       └── api-response.model.ts
   │   │
   │   ├── features/
   │   │   ├── auth/
   │   │   │   ├── login/
   │   │   │   ├── register/
   │   │   │   ├── forgot-password/
   │   │   │   └── auth-routing.module.ts
   │   │   ├── dashboard/
   │   │   │   ├── dashboard.component.ts
   │   │   │   └── widgets/
   │   │   │       ├── metric-card/         // Componente personalizado
   │   │   │       ├── chart-card/          // Componente personalizado
   │   │   │       └── stats-grid/          // Componente personalizado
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
   │   │   │   ├── ui/                      // Componentes del Design System
   │   │   │   │   ├── button/              // Componente Button personalizado
   │   │   │   │   ├── card/                // Componente Card personalizado
   │   │   │   │   ├── input/               // Componente Input personalizado
   │   │   │   │   ├── select/              // Componente Select personalizado
   │   │   │   │   ├── textarea/            // Componente Textarea personalizado
   │   │   │   │   ├── checkbox/            // Componente Checkbox personalizado
   │   │   │   │   ├── radio/               // Componente Radio personalizado
   │   │   │   │   ├── switch/              // Componente Switch personalizado
   │   │   │   │   ├── tag/                 // Componente Tag/Badge personalizado
   │   │   │   │   ├── table/               // Componente Table personalizado
   │   │   │   │   ├── pagination/          // Componente Pagination personalizado
   │   │   │   │   ├── tabs/                // Componente Tabs personalizado
   │   │   │   │   ├── dialog/              // Componente Dialog/Modal personalizado
   │   │   │   │   ├── dropdown/            // Componente Dropdown personalizado
   │   │   │   │   ├── toast/               // Componente Toast personalizado
   │   │   │   │   ├── loading-spinner/     // Componente Spinner personalizado
   │   │   │   │   ├── breadcrumb/          // Componente Breadcrumb personalizado
   │   │   │   │   ├── tooltip/             // Componente Tooltip personalizado
   │   │   │   │   └── avatar/              // Componente Avatar personalizado
   │   │   │   ├── layout/
   │   │   │   │   ├── sidebar/             // Sidebar del design system
   │   │   │   │   ├── header/              // Header/TopBar del design system
   │   │   │   │   ├── main-layout/         // Layout principal
   │   │   │   │   └── auth-layout/         // Layout para páginas de auth
   │   │   │   └── data-display/
   │   │   │       ├── metric-display/      // Métricas con trend indicators
   │   │   │       ├── chart-wrapper/       // Wrapper para Chart.js
   │   │   │       └── empty-state/         // Estados vacíos
   │   │   ├── pipes/
   │   │   │   ├── date-format.pipe.ts
   │   │   │   └── currency-format.pipe.ts
   │   │   └── directives/
   │   │       ├── has-role.directive.ts
   │   │       ├── click-outside.directive.ts
   │   │       └── auto-focus.directive.ts
   │   │
   │   ├── store/
   │   │   ├── auth/
   │   │   ├── users/
   │   │   ├── products/
   │   │   ├── categories/
   │   │   ├── orders/
   │   │   └── app.state.ts
   │   │
   │   └── styles/
   │       ├── _variables.scss            // Variables del design system
   │       ├── _tokens.scss                // Tokens de color OKLCH
   │       ├── _typography.scss            // Sistema tipográfico
   │       ├── _utilities.scss             // Clases utilitarias
   │       ├── _animations.scss            // Animaciones y transiciones
   │       └── styles.scss                 // Estilos globales
