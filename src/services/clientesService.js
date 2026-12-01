import api from "./api";

// GET PARA OBTENER TODOS LOS CLIENTES
export const obtenerClientes = async () => {
    const respuesta = await api.get("/api/clientes");
    return respuesta.data;
};

// DELETE ELIMINAR CLIENTE
export const eliminarCliente = async (id) => {
    const respuesta = await api.delete(`/api/clientes/${id}`);
    return respuesta;
};

// GET OBTENER POR ID
export const obtenerClientePorId = async (id) => {
    const respuesta = await api.get(`/api/clientes/${id}`);
    return respuesta.data;
};

// POST REGISTRAR UN NUEVO CLIENTE
export const crearCliente = async (cliente) => {
    const respuesta = await api.post("/api/clientes", cliente);
    return respuesta.data;
};

// PUT ACTUALIZAR UN CLIENTE EXISTENTE
export const actualizarCliente = async (id, cliente) => {
    const respuesta = await api.put(`/api/clientes/${id}`, cliente);
    return respuesta.data;
};


