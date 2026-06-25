const API_URL = 'http://localhost:3000/api/incidencias';

export const getIncidencias = async () => {
    const response = await fetch(API_URL);
    return await response.json();
};

export const crearIncidencia = async (incidencia) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(incidencia)
    });
    return await response.json();
};

export const eliminarIncidencia = async (id) => {
    await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
};