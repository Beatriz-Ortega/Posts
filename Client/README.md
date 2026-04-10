# Post Management App (Client)

Frontend para la de gestión de posts (nombre, descripción).

## Tecnologías Utilizadas

- Core: React 19 + Vite
- Lenguaje: TypeScript
- Estado Global: Redux
- Estilos: Bootstrap 5 + React-Bootstrap + Sass
- Iconos: Bootstrap Icons
- HTTP Client: Axios

## Características Principales

- Listado Dinámico: Visualización de posts en una tabla.
- Buscador en Tiempo Real: Filtrado local por nombre de post.
- Creación de Posts: Formulario con validación (campo nombre requerido).
- Edición: Modal específico para actualizar la descripción del post.
- Eliminación: Confirmación mediante modal de alerta personalizado.
- Estado Global: Sincronización automática de la UI tras operaciones CRUD.

## Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- El servidor backend debe estar en ejecución (ver carpeta `Server`)

## Configuración y Despliegue Local

Estos son los pasos para poner en marcha el cliente:

1. Posicionarse en la carpeta client:
   ```bash
   cd client
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Verificar URL de la API:
   asegurar que en `src/features/posts/postsSlice.ts` la constante `API_URL` apunte a tu servidor local:
   ```typescript
   const API_URL = 'http://localhost:3000/api/posts';
   ```

4. Iniciar en modo desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación se abrirá normalmente en `http://localhost:5173`.

## Estructura del Proyecto

- `src/app/store.ts`: Configuración Redux.
- `src/features/posts/`: Lógica de Redux.
- `src/components/`: Componentes de UI y Modales.
- `src/App.tsx`: Punto de entrada principal y layout.
