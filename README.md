# Gestión de Préstamos

Aplicación **full stack** para la gestión de préstamos de artículos de la unidad de informática.  
Incluye un **backend en Node.js** (API REST) y un **frontend en HTML y JS** y uso de **Bootstrap**.

---

## Requisitos

- Node.js v22.16.0.
- Navegador web.

---
### 1. Iniciar backend

1. Abrir una terminal en la carpeta del proyecto.  
2. Ejecuta el servidor con:

   ```bash
   node server.js


### 2. Iniciar Frontend

1. Abrir **index.html** en un navegador

## Backend docs

### Endpoints disponibles

- **POST /prestamo**  
  Registra un préstamo.  
  Recibe JSON con los campos:

  ```json
  {
    "nombre_estudiante": "Juan Pérez",
    "codigo_estudiante": "12345678",
    "email": "juan@example.com",
    "articulo": "Laptop",
    "observaciones": "Cuidado con la batería"
  }

- **GET /prestamos**  
  Retorna un JSON con todos los registros de préstamos almacenados en memoria.

