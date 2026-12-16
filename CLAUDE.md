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

| Elemento        | Convención        | Ejemplo               |
| --------------- | ----------------- | --------------------- |
| Componentes Vue | PascalCase        | `UserForm.vue`        |
| Vistas          | PascalCase        | `ClientesView.vue`    |
| Composables     | camelCase con use | `useClientes.ts`      |
| Stores          | camelCase         | `clientes.store.ts`   |
| Servicios       | camelCase         | `clientes.service.ts` |
| Interfaces      | PascalCase        | `Cliente`             |
| Types           | PascalCase        | `ClienteStatus`       |
| Constantes      | UPPER_SNAKE_CASE  | `API_URL`             |
| Funciones       | camelCase         | `getClientes`         |
| Variables       | camelCase         | `clienteActual`       |
| Carpetas        | kebab-case        | `user-profile`        |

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

## 10. Tailwind CSS

- Utilizar Tailwind CSS para los estilos.
- Evitar CSS personalizado cuando Tailwind resuelva adecuadamente la necesidad.
- Mantener consistencia visual entre componentes.
- Evitar clases duplicadas o innecesarias.
- Los estilos reutilizables deben encapsularse en componentes cuando corresponda.
- No introducir librerías de estilos adicionales sin justificación.

## 11. Rutas

- Cada módulo debe definir sus rutas en su propio archivo `routes.ts`.
- El router principal debe encargarse de importar y registrar las rutas de los módulos.
- Utilizar lazy loading para cargar las vistas cuando corresponda.
- Utilizar nombres descriptivos para las rutas.
- Mantener los layouts separados de las vistas funcionales.

## 12. Manejo de errores

- Manejar errores de peticiones HTTP.
- Evitar bloques de código redundantes para manejar errores.
- Mostrar mensajes comprensibles al usuario.
- No ocultar errores inesperadamente.
- No mostrar información sensible en consola.
- Evitar duplicar lógica de manejo de errores en diferentes componentes.

## 13. Convención de commits

Utilizar Conventional Commits.

Estructura:

```text
<tipo>(<ámbito>): <descripción>
```

Tipos permitidos:

| Tipo     | Uso                          |
| -------- | ---------------------------- |
| feat     | Nueva funcionalidad          |
| fix      | Corrección de errores        |
| refactor | Refactorización              |
| style    | Cambios de estilos o formato |
| docs     | Documentación                |
| test     | Pruebas                      |
| perf     | Rendimiento                  |
| build    | Dependencias y compilación   |
| ci       | Integración continua         |
| chore    | Mantenimiento                |
| revert   | Revertir cambios             |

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

## 14. Instrucciones para Claude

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

### Antes de finalizar una tarea

- Verificar que los imports sean correctos.
- Verificar que no existan errores de TypeScript.
- Verificar que los componentes sigan las convenciones.
- Ejecutar las comprobaciones disponibles del proyecto cuando corresponda.
- Informar brevemente qué archivos fueron modificados y qué cambios se realizaron.

## 15. Prioridad de las instrucciones

En caso de conflicto entre instrucciones:

1. Requerimiento explícito del usuario.
2. Convenciones y arquitectura documentadas en este archivo.
3. Patrones ya establecidos en el código del proyecto.
4. Buenas prácticas generales de desarrollo.

No introducir patrones nuevos sin una razón técnica que lo justifique.
