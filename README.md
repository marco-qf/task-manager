# 🚀 Task Manager Pro

Aplicación web Full Stack de gestión de tareas con operaciones CRUD completas.

## 🛠️ Stack Tecnológico

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Base de datos:** MySQL + Prisma ORM
- **Arquitectura:** REST API con separación de responsabilidades

## ✨ Funcionalidades

- ✅ Crear tareas con título, descripción y prioridad
- ✅ Listar todas las tareas ordenadas por fecha
- ✅ Editar tareas existentes
- ✅ Eliminar tareas con confirmación
- ✅ Sistema de prioridades: Alta, Media y Baja
- ✅ Validación de datos en frontend y backend
- ✅ Manejo centralizado de errores

## 📁 Estructura del Proyecto

task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── middlewares/
│   └── prisma/
└── frontend/
    └── src/
        ├── pages/
        └── services/

## 🚀 Cómo ejecutar localmente

### Backend
cd backend
npm install
npx prisma migrate dev
node src/app.js

### Frontend
cd frontend
npm install
npm run dev

## 📸 Screenshot

![Task Manager Screenshot](screenshot.png)