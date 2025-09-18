import { createServer } from "http";
import { parse } from "url";

const prestamos = [];

const validarPrestamo = (data) => {
  const errores = [];
  const codRegex = /^\d{8}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  
  //Check name
  if (!data.nombre_estudiante) {
    errores.push("El nombre del estudiante es obligatorio");
  }

  //Chek id
  if (!data.codigo_estudiante) {
    errores.push("El código de estudiante es obligatorio");
  } else if (!codRegex.test(data.codigo_estudiante)) {
    errores.push("El código de estudiante debe ser numérico de 8 dígitos");
  }

  //Check email
  if (!data.email) {
    errores.push("El email es obligatorio");
  } else if (!emailRegex.test(data.email)) {
    errores.push("El email no tiene un formato válido");
  }

  //Check article
  if (!data.articulo) {
    errores.push("El artículo es obligatorio");
  }

  //Check obseravtions
  if (data.observaciones && data.observaciones.length > 100) {
    errores.push("Las observaciones no pueden superar los 100 caracteres");
  }

  return errores;
}

const server = createServer((request, response) => {
  const { pathname } = parse(request.url, true);

  // CORS and OPTIONS
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  //POST METHOD
  if (request.method === "POST" && pathname === "/prestamo") {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });

    request.on("end", () => {
      try {
        const data = JSON.parse(body);
        const errores = validarPrestamo(data);

        if (errores.length > 0) {
          response.writeHead(400, { "Content-Type": "application/json" });
          response.end(JSON.stringify({ errores }));
          return;
        }

        prestamos.push(data);

        response.writeHead(201, { "Content-Type": "application/json" });
        response.end(JSON.stringify({ mensaje: "Préstamo registrado exitosamente en el servidor", prestamo: data}));
      } catch (e) {
        response.writeHead(400, { "Content-Type": "application/json" });
        response.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });
  } 

  //GET METHOD
  else if (request.method === "GET" && pathname === "/prestamos") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(prestamos));
  } else {
    response.writeHead(404, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "Endpoint no encontrado" }));
  }
});

//Init server
const PORT = 8080;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
