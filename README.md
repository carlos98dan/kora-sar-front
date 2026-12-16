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

# Convención de commits

Se utilizará [Conventional Commits](https://www.conventionalcommits.org/) para estandarizar los mensajes de commit.

### Estructura

```text
<tipo>(<ámbito>): <descripción>
```

- **tipo:** categoría del cambio.
- **ámbito:** módulo o área afectada (opcional).
- **descripción:** resumen breve del cambio en infinitivo o modo imperativo.

### Tipos de commits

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

### Ejemplos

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

### Reglas

1. Utilizar mensajes en español.
2. Escribir la descripción en minúsculas, sin punto final.
3. Mantener mensajes breves y descriptivos.
4. Utilizar el ámbito para identificar el módulo afectado cuando corresponda.
5. Un commit debe representar un cambio lógico y específico.
6. Si un cambio introduce una modificación incompatible, indicarlo con `!` después del tipo o ámbito y describirlo mediante `BREAKING CHANGE` en el cuerpo del commit.

### Ejemplo de cambio incompatible

```bash
feat(clientes)!: modificar estructura de respuesta de clientes
```
