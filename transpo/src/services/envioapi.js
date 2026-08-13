const API_URL = 'http://localhost:8080/api/envios';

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

// LISTAR
export async function listarEnvios() {
    const response = await fetch(API_URL);
    return parseResponse(response);
}

// OBTENER POR ID
export async function obtenerEnvio(id) {
    const response = await fetch(`${API_URL}/${id}`);
    return parseResponse(response);
}

// CREAR
export async function crearEnvio(data) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data),
    });
    return parseResponse(response);
}

// ACTUALIZAR (Aquí estaba el error, faltaba la llave '{' )
export async function actualizarEnvio(id, data) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data),
    });
    return parseResponse(response);
}

// ELIMINAR
export async function eliminarEnvio(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    return parseResponse(response);
}