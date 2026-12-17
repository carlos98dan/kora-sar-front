
# CLAUDE.md

## 1. Descripción del proyecto

Proyecto frontend desarrollado con:

- Vue 3
- TypeScript
- Vite
- Pinia
- Vue Router
- Tailwind CSS
- Axios

La arquitectura está organizada por módulos funcionales, buscando mantener una separación clara de responsabilidades, reutilización de componentes y facilidad de mantenimiento.

## 2. Principios generales

- Mantener el código simple, legible y escalable.
- Evitar sobrearquitectura y abstracciones innecesarias.
- Reutilizar componentes y funcionalidades cuando tenga sentido.
- Mantener una separación clara entre lógica de negocio, presentación y comunicación HTTP.
- No duplicar código existente.
- Antes de crear un componente, servicio o utilidad, verificar si ya existe algo reutilizable.
- No modificar funcionalidades ajenas al requerimiento.
- Respetar las convenciones y patrones existentes en el proyecto.

## 3. Arquitectura del proyecto

El proyecto utiliza una arquitectura modular.

```text
src/
├── assets/
├── shared/
│   ├── components/
│   ├── composables/
│   ├── services/
│   ├── interfaces/
│   ├── types/
│   ├── utils/
│   └── constants/
│
├── modules/
│   ├── login/
│   ├── clientes/
│   └── productos/
│
├── layouts/
├── router/
├── stores/
├── services/
│   └── api.ts
├── App.vue
└── main.ts
```

### Responsabilidades

- `assets`: imágenes, iconos y recursos estáticos.
- `shared`: elementos reutilizables entre módulos.
- `modules`: funcionalidades independientes del sistema.
- `layouts`: estructuras visuales generales.
- `router`: configuración centralizada de rutas.
- `stores`: estados globales de la aplicación.
- `services/api.ts`: configuración centralizada del cliente HTTP.

### Estructura de los módulos

Cada módulo debe mantener su propia organización:

```text
clientes/
├── components/
├── views/
├── services/
├── stores/
├── interfaces/
└── routes.ts
```

Reglas:

- Los componentes específicos deben permanecer dentro de su módulo.
- Los componentes reutilizables globales deben ubicarse en `shared/components`.
- Cada módulo debe administrar sus propias rutas.
- Cada módulo debe administrar su propio estado cuando sea necesario.
- Un módulo no debe importar componentes internos de otro módulo.
- `shared` nunca debe depender de `modules`.

## 4. Convenciones de nombres

Utilizar las siguientes convenciones:

| Elemento | Convención | Ejemplo |
|---|---|---|
| Componentes Vue | PascalCase | `UserForm.vue` |
| Vistas | PascalCase | `ClientesView.vue` |
| Composables | camelCase con use | `useClientes.ts` |
| Stores | camelCase | `clientes.store.ts` |
| Servicios | camelCase | `clientes.service.ts` |
| Interfaces | PascalCase | `Cliente` |
| Types | PascalCase | `ClienteStatus` |
| Constantes | UPPER_SNAKE_CASE | `API_URL` |
| Funciones | camelCase | `getClientes` |
| Variables | camelCase | `clienteActual` |
| Carpetas | kebab-case | `user-profile` |

Los nombres deben ser descriptivos y representar claramente su responsabilidad.

## 5. Vue 3

### Composition API

- Utilizar exclusivamente Composition API.
- Utilizar `<script setup lang="ts">` en los componentes.
- Preferir `ref` para estados reactivos.
- Utilizar `computed` para valores derivados.
- Utilizar `watch` y `watchEffect` únicamente cuando sean necesarios.
- Evitar lógica compleja directamente en los templates.
- Extraer lógica reutilizable a composables.

Ejemplo:

```vue
<script setup lang="ts">
import { computed, ref } from "vue";

const search = ref("");
const clientes = ref([]);

const filteredClientes = computed(() =>
  clientes.value.filter((cliente) =>
    cliente.name.toLowerCase().includes(search.value.toLowerCase()),
  ),
);
</script>

<template>
  <div>
    <input v-model="search" />

    <div v-for="cliente in filteredClientes" :key="cliente.id">
      {{ cliente.name }}
    </div>
  </div>
</template>
```

## 6. TypeScript

- Mantener el tipado estricto.
- Evitar el uso de `any`.
- No utilizar `@ts-ignore` para ocultar errores de tipado.
- Definir interfaces y tipos cuando aporten claridad.
- Evitar duplicar definiciones de tipos.
- No utilizar interfaces innecesarias para estructuras simples.
- Tipar parámetros y retornos de funciones cuando sea conveniente.

## 7. Componentes

- Cada componente debe tener una responsabilidad clara.
- Evitar componentes excesivamente grandes.
- Separar componentes cuando exista una responsabilidad reutilizable o independiente.
- Utilizar `defineProps` y `defineEmits` para la comunicación entre componentes.
- No acceder directamente al estado interno de otros componentes.
- Mantener la presentación separada de la lógica de negocio.

## 8. Pinia

- Utilizar Pinia para administrar estados compartidos.
- Los stores deben pertenecer al módulo correspondiente, salvo que sean estados globales.
- Evitar almacenar información que pueda calcularse mediante `computed`.
- Mantener las acciones relacionadas con el estado dentro del store.
- No utilizar stores para estados locales que únicamente necesita un componente.

## 9. Servicios y peticiones HTTP

- Utilizar Axios mediante la instancia centralizada en `src/services/api.ts`.
- No crear instancias independientes de Axios en cada módulo.
- Las peticiones específicas deben estar dentro de los servicios del módulo.
- Los componentes no deben realizar peticiones HTTP directamente.
- Mantener los parámetros y respuestas correctamente tipados.
- Centralizar configuraciones comunes como headers, interceptores y autenticación.

Ejemplo:

```ts
// modules/clientes/services/clientes.service.ts

import api from "@/services/api";

export const getClientes = () => {
  return api.get("/clientes");
};
```

## 10. Estándar de respuestas de la API

Todas las respuestas JSON del backend deben seguir una estructura estandarizada para mantener consistencia en el consumo de información desde el frontend.

### Estructura general

```json
{
  "status": "success",
  "message": "Operación realizada correctamente",
  "data": null,
  "meta": null,
  "errors": null
}
```

### Propiedades

| Propiedad | Tipo | Descripción |
|---|---|---|
| `status` | string | Estado de la operación: `success` o `error`. |
| `message` | string | Mensaje descriptivo de la operación. |
| `data` | object / array / null | Información devuelta por el endpoint. |
| `meta` | object / null | Información adicional, como paginación y totales. |
| `errors` | array / null | Detalles de errores de validación o procesamiento. |

### Respuesta exitosa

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

### Respuesta exitosa con múltiples registros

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

### Respuesta de error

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

### Respuesta sin contenido

Para operaciones exitosas que no necesitan devolver información:

```json
{
  "status": "success",
  "message": "Cliente eliminado correctamente",
  "data": null,
  "meta": null,
  "errors": null
}
```

### Convenciones obligatorias

- Mantener las mismas propiedades en todas las respuestas JSON.
- Utilizar `null` cuando una propiedad no tenga información.
- `data` debe contener exclusivamente la información principal de la operación.
- `meta` debe contener información complementaria, como paginación, totales o metadatos.
- `errors` debe contener los detalles de los errores cuando corresponda.
- Los mensajes deben ser descriptivos y comprensibles.
- No utilizar `status` para reemplazar los códigos HTTP.
- No incluir información sensible en mensajes o detalles de errores.
- Las respuestas HTTP `204 No Content` deben estar vacías y no incluir JSON.

### Códigos HTTP

Utilizar los códigos HTTP correspondientes a cada operación:

| Código | Descripción |
|---|---|
| 200 | Operación exitosa. |
| 201 | Recurso creado correctamente. |
| 204 | Operación exitosa sin contenido. |
| 400 | Solicitud incorrecta. |
| 401 | Usuario no autenticado. |
| 403 | Usuario sin permisos. |
| 404 | Recurso no encontrado. |
| 409 | Conflicto de información. |
| 422 | Error de validación. |
| 500 | Error interno del servidor. |

### Interfaces TypeScript

La estructura debe estar tipada mediante interfaces reutilizables.

Ubicación recomendada: `src/shared/interfaces/api-response.interface.ts`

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

### Consumo desde los servicios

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

Para acceder a la información:

```ts
const response = await getClientes();

const clientes = response.data.data;
```

## 11. Tailwind CSS

- Utilizar Tailwind CSS para los estilos.
- Evitar CSS personalizado cuando Tailwind resuelva adecuadamente la necesidad.
- Mantener consistencia visual entre componentes.
- Evitar clases duplicadas o innecesarias.
- Los estilos reutilizables deben encapsularse en componentes cuando corresponda.
- No introducir librerías de estilos adicionales sin justificación.

## 12. Rutas

- Cada módulo debe definir sus rutas en su propio archivo `routes.ts`.
- El router principal debe encargarse de importar y registrar las rutas de los módulos.
- Utilizar lazy loading para cargar las vistas cuando corresponda.
- Utilizar nombres descriptivos para las rutas.
- Mantener los layouts separados de las vistas funcionales.

## 13. Manejo de errores

- Manejar errores de peticiones HTTP.
- Evitar bloques de código redundantes para manejar errores.
- Mostrar mensajes comprensibles al usuario.
- No ocultar errores inesperadamente.
- No mostrar información sensible en consola.
- Evitar duplicar lógica de manejo de errores en diferentes componentes.
- Diferenciar los errores HTTP de los errores de ejecución del frontend.
- Utilizar la propiedad `errors` para identificar errores específicos de validación.
- Utilizar la propiedad `message` para mostrar mensajes generales cuando corresponda.
- Centralizar el manejo de errores HTTP comunes cuando sea conveniente mediante interceptores de Axios.

## 14. Convención de commits

Utilizar Conventional Commits.

Estructura:

```text
<tipo>(<ámbito>): <descripción>
```

Tipos permitidos:

| Tipo | Uso |
|---|---|
| feat | Nueva funcionalidad |
| fix | Corrección de errores |
| refactor | Refactorización |
| style | Cambios de estilos o formato |
| docs | Documentación |
| test | Pruebas |
| perf | Rendimiento |
| build | Dependencias y compilación |
| ci | Integración continua |
| chore | Mantenimiento |
| revert | Revertir cambios |

Ejemplos:

```text
feat(clientes): agregar registro de clientes
fix(login): corregir validación de credenciales
refactor(productos): simplificar búsqueda
style(shared): ajustar estilos del botón
docs(readme): actualizar documentación
chore(deps): actualizar dependencias
```

Reglas:

- Escribir los mensajes en español.
- Utilizar minúsculas en la descripción.
- No colocar punto final.
- Mantener mensajes breves y descriptivos.
- Un commit debe representar un cambio lógico.

## 15. Instrucciones para Claude

Al trabajar en este proyecto:

1. Analizar primero la estructura existente antes de realizar cambios.
2. Revisar los componentes, servicios y composables disponibles antes de crear nuevos.
3. Seguir la arquitectura modular definida.
4. No instalar dependencias sin una necesidad justificada.
5. No modificar configuraciones globales sin que sea necesario.
6. No crear archivos adicionales innecesarios.
7. No cambiar nombres o estructuras existentes sin justificación.
8. Mantener compatibilidad con TypeScript.
9. No generar documentación adicional si no se solicita.
10. Implementar únicamente lo solicitado, evitando cambios fuera del alcance.
11. Respetar el estándar de respuestas de API al consumir endpoints.
12. No asumir estructuras de respuesta diferentes a `ApiResponse<T>` sin verificar primero el contrato real del backend.
13. No duplicar interfaces de respuesta de API en los módulos.

### Antes de finalizar una tarea

- Verificar que los imports sean correctos.
- Verificar que no existan errores de TypeScript.
- Verificar que los componentes sigan las convenciones.
- Ejecutar las comprobaciones disponibles del proyecto cuando corresponda.
- Informar brevemente qué archivos fueron modificados y qué cambios se realizaron.

## 16. Prioridad de las instrucciones

En caso de conflicto entre instrucciones:

1. Requerimiento explícito del usuario.
2. Convenciones y arquitectura documentadas en este archivo.
3. Patrones ya establecidos en el código del proyecto.
4. Buenas prácticas generales de desarrollo.

No introducir patrones nuevos sin una razón técnica que lo justifique.
