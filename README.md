# Estructura del proyecto

```text
src/
├── assets/
│   ├── images/
│   ├── icons/
│   └── styles/
│
├── shared/
│   ├── components/
│   │   ├── button/
│   │   ├── input/
│   │   ├── card/
│   │   ├── modal/
│   │   └── table/
│   ├── composables/
│   ├── services/
│   ├── interfaces/
│   ├── types/
│   ├── utils/
│   └── constants/
│
├── modules/
│   ├── login/
│   │   ├── components/
│   │   ├── views/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── interfaces/
│   │   └── routes.ts
│   │
│   ├── clientes/
│   │   ├── components/
│   │   ├── views/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── interfaces/
│   │   └── routes.ts
│   │
│   └── productos/
│       ├── components/
│       ├── views/
│       ├── services/
│       ├── stores/
│       ├── interfaces/
│       └── routes.ts
│
├── layouts/
│   ├── AuthLayout.vue
│   └── MainLayout.vue
│
├── router/
│   └── index.ts
│
├── stores/
│   └── app.store.ts
│
├── services/
│   └── api.ts
│
├── App.vue
└── main.ts
```

## Descripción de carpetas

| Carpeta           | Descripción                                          |
| ----------------- | ---------------------------------------------------- |
| `assets`          | Recursos estáticos, imágenes, iconos y estilos.      |
| `shared`          | Componentes, composables y utilidades reutilizables. |
| `modules`         | Módulos independientes del sistema.                  |
| `components`      | Componentes propios de cada módulo.                  |
| `views`           | Vistas o páginas del módulo.                         |
| `services`        | Servicios y peticiones HTTP del módulo.              |
| `stores`          | Gestión de estados mediante Pinia.                   |
| `interfaces`      | Interfaces y contratos TypeScript.                   |
| `types`           | Tipos reutilizables.                                 |
| `layouts`         | Estructuras visuales generales.                      |
| `router`          | Configuración centralizada de Vue Router.            |
| `stores`          | Estados globales de la aplicación.                   |
| `services/api.ts` | Instancia centralizada de Axios o cliente HTTP.      |

## Reglas de arquitectura

1. Cada módulo administra sus propias rutas mediante `routes.ts`.
2. Cada módulo administra su propio estado mediante Pinia.
3. Los componentes reutilizables globales pertenecen a `shared/components`.
4. Los componentes específicos pertenecen al módulo correspondiente.
5. `shared` no debe depender de ningún módulo.
6. Todos los servicios HTTP deben utilizar la instancia centralizada de `services/api.ts`.
7. Los layouts se comparten entre módulos según el contexto de navegación.
8. Evitar sobrearquitectura: agregar carpetas adicionales únicamente cuando exista una necesidad real.

---

# Estándar de respuestas de la API

Todas las respuestas JSON del backend deben seguir una estructura estandarizada para garantizar consistencia en el consumo de información desde el frontend.

## Estructura general

Todas las respuestas deben mantener las mismas propiedades:

```json
{
  "status": "success",
  "message": "Operación realizada correctamente",
  "data": null,
  "meta": null,
  "errors": null
}
```

## Descripción de propiedades

| Propiedad | Tipo                  | Descripción                                            |
| --------- | --------------------- | ------------------------------------------------------ |
| `status`  | string                | Estado de la operación: `success` o `error`.           |
| `message` | string                | Mensaje descriptivo de la operación.                   |
| `data`    | object / array / null | Información principal devuelta por el endpoint.        |
| `meta`    | object / null         | Información complementaria, como paginación o totales. |
| `errors`  | array / null          | Detalles de errores de validación o procesamiento.     |

## Ejemplos de respuestas

### 1. Respuesta exitosa

Consulta de un registro:

```json
{
  "status": "success",
  "message": "Cliente encontrado correctamente",
  "data": {
    "id": 1,
    "name": "Carlos",
    "email": "carlos@example.com"
  },
  "meta": null,
  "errors": null
}
```

### 2. Respuesta exitosa con múltiples registros

Consulta con paginación:

```json
{
  "status": "success",
  "message": "Clientes obtenidos correctamente",
  "data": [
    {
      "id": 1,
      "name": "Carlos"
    },
    {
      "id": 2,
      "name": "Daniel"
    }
  ],
  "meta": {
    "pagination": {
      "total": 50,
      "per_page": 10,
      "current_page": 1,
      "last_page": 5,
      "from": 1,
      "to": 10
    }
  },
  "errors": null
}
```

### 3. Respuesta con errores

Error de validación:

```json
{
  "status": "error",
  "message": "Error de validación",
  "data": null,
  "meta": null,
  "errors": [
    {
      "field": "email",
      "message": "El correo electrónico es obligatorio"
    },
    {
      "field": "password",
      "message": "La contraseña debe tener mínimo 8 caracteres"
    }
  ]
}
```

### 4. Respuesta sin contenido

Operación exitosa que no requiere devolver información:

```json
{
  "status": "success",
  "message": "Cliente eliminado correctamente",
  "data": null,
  "meta": null,
  "errors": null
}
```

## Códigos HTTP

El backend debe utilizar los códigos HTTP correspondientes a cada operación. La propiedad `status` complementa el código HTTP, pero nunca lo reemplaza.

| Código | Descripción                      |
| ------ | -------------------------------- |
| `200`  | Operación exitosa.               |
| `201`  | Recurso creado correctamente.    |
| `204`  | Operación exitosa sin contenido. |
| `400`  | Solicitud incorrecta.            |
| `401`  | Usuario no autenticado.          |
| `403`  | Usuario sin permisos.            |
| `404`  | Recurso no encontrado.           |
| `409`  | Conflicto de información.        |
| `422`  | Error de validación.             |
| `500`  | Error interno del servidor.      |

**Importante:** las respuestas `204 No Content` deben estar vacías, sin contenido JSON.

## Convenciones

1. Mantener las mismas propiedades en todas las respuestas JSON.
2. Utilizar `null` cuando una propiedad no tenga información.
3. `data` debe contener exclusivamente la información principal de la operación.
4. `meta` debe contener información complementaria, como paginación, totales o metadatos.
5. `errors` debe contener los detalles de los errores cuando corresponda.
6. Los mensajes deben ser descriptivos y comprensibles.
7. No utilizar `status` para reemplazar los códigos HTTP.
8. No incluir información sensible en mensajes o detalles de errores.
9. Los nombres de las propiedades deben mantenerse en inglés y utilizar `snake_case` cuando contengan varias palabras.

## Interfaces TypeScript

La estructura debe estar tipada mediante interfaces reutilizables.

Ubicación recomendada:

`src/shared/interfaces/api-response.interface.ts`

```ts
export interface ApiResponse<T> {
  status: "success" | "error";
  message: string;
  data: T | null;
  meta: ApiMeta | null;
  errors: ApiError[] | null;
}

export interface ApiMeta {
  pagination?: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
  };
}

export interface ApiError {
  field: string | null;
  message: string;
}
```

## Consumo desde los servicios

Los servicios deben utilizar la interfaz genérica `ApiResponse<T>` para tipar las respuestas.

Ejemplo:

```ts
// modules/clientes/services/clientes.service.ts

import api from "@/services/api";
import type { ApiResponse } from "@/shared/interfaces/api-response.interface";

export interface Cliente {
  id: number;
  name: string;
  email: string;
}

export const getClientes = () => {
  return api.get<ApiResponse<Cliente[]>>("/clientes");
};
```

Acceso a la información:

```ts
const response = await getClientes();

const clientes = response.data.data;
```

---

# Convención de commits

Se utilizará [Conventional Commits](https://www.conventionalcommits.org/) para estandarizar los mensajes de commit.

## Estructura

```text
<tipo>(<ámbito>): <descripción>
```

- **tipo:** categoría del cambio.
- **ámbito:** módulo o área afectada (opcional).
- **descripción:** resumen breve del cambio en infinitivo o modo imperativo.

## Tipos de commits

| Tipo       | Descripción                                       |
| ---------- | ------------------------------------------------- |
| `feat`     | Nueva funcionalidad.                              |
| `fix`      | Corrección de errores.                            |
| `refactor` | Refactorización sin cambiar el comportamiento.    |
| `style`    | Cambios de formato, estilos o espacios.           |
| `docs`     | Cambios en documentación.                         |
| `test`     | Creación o modificación de pruebas.               |
| `perf`     | Mejoras de rendimiento.                           |
| `build`    | Cambios en dependencias o sistema de compilación. |
| `ci`       | Cambios en integración continua.                  |
| `chore`    | Tareas generales de mantenimiento.                |
| `revert`   | Revertir un commit anterior.                      |

## Ejemplos

```bash
feat(clientes): agregar registro de clientes

fix(login): corregir validación de credenciales

refactor(productos): simplificar lógica de búsqueda

style(shared): ajustar estilos del componente button

docs(readme): documentar estructura del proyecto

test(clientes): agregar pruebas de creación

build(deps): actualizar dependencias

chore(config): configurar variables de entorno
```

## Reglas

1. Utilizar mensajes en español.
2. Escribir la descripción en minúsculas, sin punto final.
3. Mantener mensajes breves y descriptivos.
4. Utilizar el ámbito para identificar el módulo afectado cuando corresponda.
5. Un commit debe representar un cambio lógico y específico.
6. Si un cambio introduce una modificación incompatible, indicarlo con `!` después del tipo o ámbito y describirlo mediante `BREAKING CHANGE` en el cuerpo del commit.

## Ejemplo de cambio incompatible

```bash
feat(clientes)!: modificar estructura de respuesta de clientes
```
