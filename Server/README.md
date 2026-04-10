# Post Management API (Server)

Backend para la de gestión de posts (nombre, descripción).

## Tecnologías Utilizadas

- Runtime: Node.js
- Framework: Express.js
- Lenguaje: TypeScript
- Base de Datos: PostgreSQL
- ORM: Prisma

## Requisitos Previos

- Node.js (v18 o superior recomendado)
- Una instancia de PostgreSQL corriendo en local
- npm o yarn

## Configuración y Despliegue Local

Estos son los pasos para levantar el servidor:

1. Posicionarse en la carpeta server:
   ```bash
   cd server
   ```


2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Configurar variables de entorno:
   Crea un archivo `.env` en la raíz de la carpeta `Server` con tu cadena de conexión a PostgreSQL:
   ```env
   DATABASE_URL="postgresql://USUARIO:PASSWORD@localhost:5432/posts_db?schema=public"
   ```

4. Generar Cliente de Prisma:
   ```bash
   npm run prisma:generate
   ```

5. Ejecutar Migraciones:
   Esto creará las tablas necesarias en tu base de datos:
   ```bash
   npm run prisma:migrate
   ```

6. Iniciar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
   El servidor estará disponible en `http://localhost:3000`.

## Endpoints Creados

- `GET /api/posts`: Listar todos los posts.
- `POST /api/posts`: Crear un nuevo post.
- `PUT /api/posts/:id`: Actualizar la descripción de un post.
- `DELETE /api/posts/:id`: Eliminar un post.
