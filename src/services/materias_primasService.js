import api from "./api";

// GET PARA OBTENER TODOS LAS MATERIA
export const obtenerMaterias_primas = async () => {
    const respuesta = await api.get("/api/materia_prima");
    return respuesta.data;
};

// DELETE ELIMINAR MATERIA
export const eliminarMateria_prima = async (id) => {
    const respuesta = await api.delete(`/api/materia_prima/${id}`);
    return respuesta;
};

// GET OBTENER POR ID
export const obtenerMateria_primaPorId = async (id) => {
    const respuesta = await api.get(`/api/materia_prima/${id}`);
    return respuesta.data;
};

// POST REGISTRAR UNA NUEVA MATERIA
export const crearMateria_prima= async (materia_prima) => {
    const respuesta = await api.post("/api/materia_prima", materia_prima);
    return respuesta.data;
};

// PUT ACTUALIZAR UNA MATERIA EXISTENTE
export const actualizarMateria_prima = async (id, materia_prima) => {
    const respuesta = await api.put(`/api/materia_prima/${id}`, materia_prima);
    return respuesta.data;
};



