const API_PORT = 8080
const API_URL = `http://localhost:${API_PORT}`;

const form = document.getElementById("formPrestamo");
const mensaje = document.getElementById("notification");
const lista = document.getElementById("listPrestamos");

// Mostrar mensajes en pantalla
function mostrarMensaje(texto, tipo) { // tipo = success || danger
    mensaje.innerHTML = `<div class="alert alert-${tipo}">${texto}</div>`;
}

// Cargar préstamos
async function cargarPrestamos() {
    try {
        const res = await fetch(`${API_URL}/prestamos`);
        const data = await res.json();

        lista.innerHTML = "";
        data.forEach((p) => {
            const li = document.createElement("li");
            li.className = "list-group-item";
            li.innerHTML = `<pre>{${p.nombre_estudiante}; cod: ${p.codigo_estudiante} email: ${p.email}; articulo: ${p.articulo}; observaciones: ${p.observaciones}</pre>`;
            lista.appendChild(li);
        });
    } catch (error) {
        mostrarMensaje("Error al cargar préstamos", "danger");
    }
}

// Enviar formulario
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
        const res = await fetch(`${API_URL}/prestamo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
        });

        const respuesta = await res.json();

        if (!res.ok) {
        mostrarMensaje(respuesta.errores?.join(", ") || respuesta.error, "danger");
        } else {
        mostrarMensaje("Préstamo registrado exitosamente", "success");
        form.reset();
        mensaje.innerHTML = "";
        cargarPrestamos();
        }
    } catch (error) {
        mostrarMensaje("Error al conectar con el servidor", "danger");
    }
});

//Cargar Prestamos al inicio
cargarPrestamos();