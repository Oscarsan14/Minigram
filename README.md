# Minigram

Minigram es una pequeña versión de Instagram que hemos ido desarrollando durante las clases de Despliegue de Aplicaciones Web.

## Funcionalidades

- Registro de usuarios.
- Inicio de sesión.
- Visualización de posts.
- Creación de posts con imágenes.
- Eliminación de posts propios.
- Dar y quitar likes.
- Crear y eliminar comentarios.

## Fases del proyecto

### 0_monolito-sqlite
Primera versión de Minigram utilizando Node.js, Express y SQLite.

### 1_monolito-postgres
Segunda versión del monolito, sustituyendo SQLite por PostgreSQL.

### 2_dos_capas
Arquitectura de dos capas en la que la aplicación y la base de datos PostgreSQL están en contenedores separados.

### 3_tres_capas
Arquitectura de tres capas formada por:
- Frontend: Angular.
- Backend: Node.js y Express (API REST).
- Base de datos: PostgreSQL.

Cada capa se ejecuta en un contenedor independiente.

## Cómo ejecutar el proyecto

Para ejecutar cualquiera de las fases, hay que entrar en su carpeta y ejecutar los siguientes comandos:

```bash
docker compose build
docker compose up -d
```

## Acceso a la aplicación

- Fase 1: http://localhost:3000
- Fase 2: http://localhost:3000
- Fase 3: http://localhost:3000
- Fase 4: http://localhost:4200

En la última fase, el backend utiliza el puerto 3000 y el frontend el puerto 4200.

Para probar las funcionalidades se puede registrar un usuario nuevo desde la aplicación.

## Detener los contenedores

Antes de ejecutar otra fase, hay que detener los contenedores de la fase anterior:

```bash
docker compose down
```


docker compose down; docker compose build --no-cache; docker compose up -d