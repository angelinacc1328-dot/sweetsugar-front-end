import api from "./api";

// GET PARA OBTENER TODOS LOS PROVEDORES
export const obtenerProvedores = async () => {
    const respuesta = await api.get("/api/provedor");
    return respuesta.data;
};

// DELETE ELIMINAR PROVEDORES
export const eliminarProvedor= async (id) => {
    const respuesta = await api.delete(`/api/provedor/${id}`);
    return respuesta;
};

// GET OBTENER POR ID
export const obtenerProvedorPorId = async (id) => {
    const respuesta = await api.get(`/api/provedor/${id}`);
    return respuesta.data;
};

// POST REGISTRAR UN NUEVO PROVEDOR
export const crearProvedor = async (provedor) => {
    const respuesta = await api.post("/api/provedor", provedor);
    return respuesta.data;
};

// PUT ACTUALIZAR UN PROVEDOR EXISTENTE
export const actualizarProvedor = async (id, provedor) => {
    const respuesta = await api.put(`/api/provedor/${id}`, provedor);
    return respuesta.data;
};


