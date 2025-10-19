# Configuración del Proxy para Angular

## ¿Qué es y para qué sirve?

El proxy permite que Angular (puerto 4200) se comunique con el backend (puerto 3000) sin problemas de CORS durante el desarrollo.

```
┌─────────────────────────────────────────────────────────┐
│                    SIN PROXY                            │
├─────────────────────────────────────────────────────────┤
│  Angular (localhost:4200)                               │
│         ↓                                               │
│  http://localhost:3000/auth/login  ❌ CORS Error       │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    CON PROXY                            │
├─────────────────────────────────────────────────────────┤
│  Angular (localhost:4200)                               │
│         ↓                                               │
│  /api/auth/login                                        │
│         ↓                                               │
│  Proxy Angular Dev Server                              │
│         ↓                                               │
│  http://localhost:3000/auth/login  ✅ Sin CORS         │
└─────────────────────────────────────────────────────────┘
```

## Configuración Actual

### proxy.conf.json

```json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "logLevel": "debug",
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

### Explicación de las opciones:

- **`/api`**: Todas las peticiones que empiecen con `/api` serán proxy-eadas
- **`target`**: URL del backend (NestJS en puerto 3000)
- **`secure: false`**: Permite conexiones HTTP (no HTTPS)
- **`logLevel: "debug"`**: Muestra información detallada en la consola
- **`changeOrigin: true`**: Cambia el header `origin` para evitar problemas
- **`pathRewrite`**: Remueve `/api` del path antes de enviar al backend
  - Frontend: `/api/auth/login`
  - Backend recibe: `/auth/login`

## Uso

### 1. Iniciar el Backend (NestJS)

```bash
cd ../backend
npm run start:dev
```

El backend estará corriendo en `http://localhost:3000`

### 2. Iniciar el Frontend (Angular)

```bash
npm start
```

El frontend estará corriendo en `http://localhost:4200` **con proxy habilitado**

### 3. En tu código

Ahora todas tus peticiones usan `/api` como base:

```typescript
// auth.service.ts
export class AuthService {
  private readonly API_URL = '/api'; // ← Usando proxy

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/auth/login`, credentials);
    // Esto se convierte en: POST http://localhost:4200/api/auth/login
    // El proxy lo redirige a: POST http://localhost:3000/auth/login
  }
}
```

## Scripts Disponibles

```bash
# Iniciar con proxy (recomendado para desarrollo)
npm start

# Iniciar sin proxy (si necesitas probar sin proxy)
npm run start:no-proxy
```

## Ejemplo de Petición

### Con Proxy (Recomendado)

```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: '/api'
};

// auth.service.ts
this.http.post('/api/auth/login', credentials);
// → Proxy lo envía a: http://localhost:3000/auth/login
```

### Sin Proxy (Requiere CORS en backend)

```typescript
// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};

// auth.service.ts
this.http.post('http://localhost:3000/auth/login', credentials);
// → Necesita CORS habilitado en el backend
```

## Rutas del Backend Proxy-eadas

Todas estas rutas serán redirigidas automáticamente:

| Frontend Request | Backend Recibe |
|-----------------|----------------|
| `/api/auth/login` | `/auth/login` |
| `/api/auth/register` | `/auth/register` |
| `/api/auth/logout` | `/auth/logout` |
| `/api/auth/refresh` | `/auth/refresh` |
| `/api/users` | `/users` |
| `/api/products` | `/products` |
| `/api/categories` | `/categories` |
| `/api/orders` | `/orders` |
| `/api/dashboard/stats` | `/dashboard/stats` |

## Debugging

Si tienes problemas, puedes ver los logs del proxy en la consola donde ejecutas `npm start`:

```
[HPM] GET /api/auth/login -> http://localhost:3000
[HPM] Rewriting path from "/api/auth/login" to "/auth/login"
```

## Configuración Avanzada

Si necesitas configuraciones más complejas, puedes usar un archivo TypeScript:

### proxy.conf.js (opcional)

```javascript
const PROXY_CONFIG = {
  '/api': {
    target: 'http://localhost:3000',
    secure: false,
    logLevel: 'debug',
    changeOrigin: true,
    pathRewrite: {
      '^/api': ''
    },
    onProxyReq: (proxyReq, req, res) => {
      // Puedes modificar la petición aquí
      console.log('Proxy request:', req.method, req.url);
    },
    onProxyRes: (proxyRes, req, res) => {
      // Puedes modificar la respuesta aquí
      console.log('Proxy response:', proxyRes.statusCode);
    }
  }
};

module.exports = PROXY_CONFIG;
```

## Múltiples Backends

Si tienes varios backends:

```json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  },
  "/socket": {
    "target": "http://localhost:3001",
    "secure": false,
    "ws": true
  }
}
```

## Producción

⚠️ **IMPORTANTE**: El proxy solo funciona en desarrollo.

En producción debes:

1. **Opción 1 - Mismo dominio**: Desplegar frontend y backend en el mismo dominio
   ```
   https://miapp.com/        → Frontend (Angular)
   https://miapp.com/api/    → Backend (NestJS)
   ```

2. **Opción 2 - CORS**: Configurar CORS en el backend para permitir el dominio del frontend
   ```typescript
   // main.ts (NestJS)
   app.enableCors({
     origin: 'https://frontend.miapp.com',
     credentials: true
   });
   ```

3. **Opción 3 - API Gateway**: Usar un API Gateway como Nginx
   ```nginx
   location / {
     proxy_pass http://frontend:4200;
   }

   location /api/ {
     proxy_pass http://backend:3000/;
   }
   ```

## Verificación

Para verificar que el proxy está funcionando:

1. Ejecuta `npm start`
2. Abre la consola del navegador (F12)
3. Ve a la pestaña Network
4. Haz login
5. Deberías ver peticiones a `http://localhost:4200/api/auth/login`
6. En la consola del terminal deberías ver logs del proxy

## Troubleshooting

### Error: ECONNREFUSED

```
[HPM] Error occurred while trying to proxy request /api/auth/login
Error: connect ECONNREFUSED 127.0.0.1:3000
```

**Solución**: El backend no está corriendo. Inicia el backend primero:

```bash
cd ../backend
npm run start:dev
```

### Error: Cannot GET /api/auth/login

**Solución**: Verifica que el path en el backend sea correcto. El proxy está funcionando pero el backend no tiene esa ruta.

### El proxy no se está usando

**Solución**: Asegúrate de ejecutar `npm start` (no `ng serve`). El comando `npm start` incluye `--proxy-config`.

### CORS Error aún con proxy

**Solución**: Reinicia el servidor de desarrollo de Angular. A veces los cambios en `proxy.conf.json` requieren reinicio.

## Referencias

- [Angular Proxy Configuration](https://angular.io/guide/build#proxying-to-a-backend-server)
- [webpack-dev-server proxy docs](https://webpack.js.org/configuration/dev-server/#devserverproxy)
