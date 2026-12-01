
import api from "./api";

// GET PARA OBTENER TODOS LOS PRODUCTOS
export const obtenerProductos = async () => {
    const respuesta = await api.get("/api/producto");
    return respuesta.data;
};

// DELETE ELIMINAR PRODUCTO
export const eliminarProducto = async (id) => {
    const respuesta = await api.delete(`/api/producto/${id}`);
    return respuesta;
};

// GET OBTENER POR ID
export const obtenerProductoPorId = async (id) => {
    const respuesta = await api.get(`/api/producto/${id}`);
    return respuesta.data;
};

// POST REGISTRAR UN NUEVO PRODUCTO
export const crearProducto = async (producto) => {
    const respuesta = await api.post("/api/producto", producto);
    return respuesta.data;
};

// PUT ACTUALIZAR UN PRODUCTO EXISTENTE
export const actualizarProducto = async (id, producto) => {
    const respuesta = await api.put(`/api/producto/${id}`, producto);
    return respuesta.data;
};


