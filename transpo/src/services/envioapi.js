const API_URL = import.meta.env.VITE_API_URL;

async function parseResponse(response) {
    if (!response.ok) {
        const errorText = await response.text();

        throw new Error(
            errorText || 'Error en la comunicación con el backend.'
        );
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// ===============================
// LISTAR TODOS LOS ENVÍOS
// GET /api/envios
// ===============================
export async function listarEnvios() {
    const response = await fetch(API_URL);
    return parseResponse(response);
}

// ===============================
// OBTENER ENVÍO POR ID
// GET /api/envios/{id}
// ===============================
export async function obtenerEnvio(id) {
    const response = await fetch(`${API_URL}/${id}`);
    return parseResponse(response);
}

// ===============================
// CREAR ENVÍO
// POST /api/envios
// ===============================
export async function crearEnvio(data) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    return parseResponse(response);
}

// ===============================
// ACTUALIZAR ENVÍO
// PUT /api/envios/{id}
// ===============================
export async function actualizarEnvio(id, data) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    return parseResponse(response);
}

// ===============================
// ELIMINAR ENVÍO
// DELETE /api/envios/{id}
// ===============================
export async function eliminarEnvio(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    return parseResponse(response);
}