# Northwind Orders CRUD app

Proyecto de ejemplo: backend Node.js + Express + PostgreSQL (Northwind) + frontend Vite TypeScript.

## Estructura

- `api/`: servidor backend Express/TypeScript
- `web/`: cliente web Vite/TypeScript

## Requisitos previos

- Node.js >= 18
- npm
- PostgreSQL instalado y en ejecución
- Base de datos `northwind` cargada

## Configuración de la base de datos

1. Crear base de datos:
   - `createdb northwind` (o pgAdmin)
2. Cargar dump Northwind
3. Parámetros en `api/engine/database.ts`:
   - host: `127.0.0.1`
   - port: `5432`
   - user: `postgres`
   - password: `1234` (cambiar)

## Arrancar backend

```bash
cd api
npm install
npx ts-node api.ts
```

La API quedará en `http://localhost:3000`.


## Arrancar frontend

```bash
cd web
npm install
npm run dev
```

Visita la URL que indique Vite (por ejemplo `http://localhost:5173`).
