
import api from "./api";

// GET PARA OBTENER TODOS LOS LOTES
export const obtenerLotes_produccion = async () => {
    const respuesta = await api.get("/api/lotes_produccion");
    return respuesta.data;
};

// DELETE ELIMINAR LOTE
export const eliminarLote_produccion = async (id) => {
    const respuesta = await api.delete(`/api/lotes_produccion/${id}`);
    return respuesta;
};

// GET OBTENER POR ID
export const obtenerLote_produccionPorId = async (id) => {
    const respuesta = await api.get(`/api/lotes_produccion/${id}`);
    return respuesta.data;
};

// POST REGISTRAR UN NUEVO LOTE
export const crearLote_produccion = async (lote_produccion) => {
    const respuesta = await api.post("/api/lotes_produccion", lote_produccion);
    return respuesta.data;
};

// PUT ACTUALIZAR UN LOTE EXISTENTE
export const actualizarLote_produccion = async (id, lote_produccion) => {
    const respuesta = await api.put(`/api/lotes_produccion/${id}`, lote_produccion);
    return respuesta.data;
};


