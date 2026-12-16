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
