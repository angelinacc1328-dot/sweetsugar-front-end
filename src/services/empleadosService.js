import api from "./api";

// GET PARA OBTENER TODOS LOS EMPLEADOS
export const obtenerEmpleados = async () => {
    const respuesta = await api.get("/api/empleado");
    return respuesta.data;
};

// DELETE ELIMINAR EMPLEADO
export const eliminarEmpleado = async (id) => {
    const respuesta = await api.delete(`/api/empleado/${id}`);
    return respuesta;
};

// GET OBTENER POR ID
export const obtenerEmpleadoPorId = async (id) => {
    const respuesta = await api.get(`/api/empleado/${id}`);
    return respuesta.data;
};

// POST REGISTRAR UN NUEVO EMPLEADO
export const crearEmpleado= async (empleado) => {
    const respuesta = await api.post("/api/empleado", empleado);
    return respuesta.data;
};

// PUT ACTUALIZAR UN EMPLEADO EXISTENTE
export const actualizarEmpleado = async (id, empleado) => {
    const respuesta = await api.put(`/api/empleado/${id}`, empleado);
    return respuesta.data;
};



