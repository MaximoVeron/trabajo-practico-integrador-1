# API REST

Este proyecto es una API REST para un sistema de blog que permite la gestión de artículos, usuarios y etiquetas. Construido con Node.js, Express y MySQL.

## Requisitos

- Node.js v14 o superior
- MySQL 5.7 o superior
- npm o yarn

## Instalación

1. Clonar el repositorio

```bash
git clone https://github.com/MaximoVeron/trabajo-practico-integrador-1.git
```

2. Instalar dependencias

```bash
npm install
```

3. Configurar variables de entorno

```bash
# Crear archivo .env con:
DB_NAME=nombre_db
DB_USER=usuario
DB_PASSWORD=contraseña
DB_HOST=localhost
JWT_SECRET=tu_secreto
```

4. Iniciar el servidor

```bash
npm run dev
```

## Endpoints

### Autenticación

- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/profile` - Obtener perfil del usuario actual
- `PUT /api/auth/profile` - Actualizar perfil
- `POST /api/auth/logout` - Cerrar sesión

### Artículos

- `POST /api/articles` - Crear artículo (usuario autenticado)
- `GET /api/articles` - Listar artículos publicados
- `GET /api/articles/:id` - Obtener artículo específico
- `GET /api/articles/user` - Listar artículos del usuario actual
- `PUT /api/articles/:id` - Actualizar artículo (solo autor o admin)
- `DELETE /api/articles/:id` - Eliminar artículo (solo autor o admin)

### Etiquetas

- `POST /api/tags` - Crear etiqueta (admin)
- `GET /api/tags` - Listar todas las etiquetas
- `GET /api/tags/:id` - Obtener etiqueta con artículos asociados
- `PUT /api/tags/:id` - Actualizar etiqueta (admin)
- `DELETE /api/tags/:id` - Eliminar etiqueta (admin)

## Validaciones

### Usuario

- Username: 3-20 caracteres, alfanumérico, único
- Email: formato válido, único
- Password: mínimo 8 caracteres, mayúscula, minúscula y número
- Role: 'user' o 'admin'

### Artículo

- Título: 3-200 caracteres, obligatorio
- Contenido: mínimo 50 caracteres, obligatorio
- Extracto: máximo 500 caracteres
- Estado: 'published' o 'archived'
- ID de usuario: debe coincidir con usuario autenticado (excepto admin)

### Etiqueta

- Nombre: 2-30 caracteres, único, sin espacios

## Modelos y Relaciones

### User

- One-to-One con Profile
- One-to-Many con Article

### Article

- Many-to-One con User
- Many-to-Many con Tag

### Tag

- Many-to-Many con Article

## Middlewares

- `authMiddleware`: Verifica token JWT
- `adminMiddleware`: Verifica rol de admin
- `ownerMiddleware`: Verifica propiedad del recurso
- Validaciones personalizadas para cada modelo

## Tecnologías

- Express.js - Framework web
- Sequelize - ORM
- JWT - Autenticación
- bcrypt - Encriptación
- express-validator - Validaciones
- MySQL - Base de datos

## Características Adicionales

- Soft delete para artículos y usuarios
- Manejo de errores centralizado
- Validaciones personalizadas
- Timestamps automáticos
- Relaciones eager loading

## Autor

Maximo Veron

---
