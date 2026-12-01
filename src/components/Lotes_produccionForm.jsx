
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useLotes_produccion } from "../context/Lotes_produccionContext";

import { obtenerLote_produccionPorId } from "../services/lotes_produccionService";
import { obtenerEmpleados } from "../services/empleadosService";
import { obtenerProductos } from "../services/productosService";
import { obtenerMaterias_primas } from "../services/materias_primasService";

function Lotes_produccionForm() {

    const [formulario, setFormulario] = useState({
        fecha_inicio: "",
        fecha_fin: "",
        estado: "",
        id_empleado: "",
        id_producto: "",
        id_materia_prima: ""
    });

    const [empleados, setEmpleados] = useState([]);
    const [productos, setProductos] = useState([]);
    const [materias_primas, setMaterias_primas] = useState([]);

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");
    console.log("ID recibido por el formulario:", id);

    const {
        registrarLote_produccionContext,
        actualizarLote_produccionContext
    } = useLotes_produccion();

    // CARGAR EMPLEADOS, PRODUCTOS Y MATERIAS PRIMAS
    useEffect(() => {

        const cargarDatos = async () => {
            try {
                const [datosEmpleados, datosProductos, datosMaterias] =
                    await Promise.all([
                        obtenerEmpleados(),
                        obtenerProductos(),
                        obtenerMaterias_primas()
                    ]);

                setEmpleados(datosEmpleados);
                setProductos(datosProductos);
                setMaterias_primas(datosMaterias);

            } catch (error) {
                console.error("Error al cargar los datos", error);
                setError("No se pudieron cargar las listas de selección");
            }
        };

        cargarDatos();

    }, []);

    // CARGAR DATOS CUANDO SE EDITA UN LOTE
    useEffect(() => {

        const cargarLotes_produccion = async () => {

            if (!id) return;

            try {
                const datos = await obtenerLote_produccionPorId(id);

                setFormulario({
                    fecha_inicio: datos.fecha_inicio || "",
                    fecha_fin: datos.fecha_fin || "",
                    estado: datos.estado || "",
                    id_empleado: datos.id_empleado || "",
                    id_producto: datos.id_producto || "",
                    id_materia_prima: datos.id_materia_prima || ""
                });

            } catch (error) {
                console.error("Error al consultar lote", error);
                setError("No se pudieron cargar los datos del lote");
            }
        };

        cargarLotes_produccion();

    }, [id]);

    // ACTUALIZAR LOS CAMPOS DEL FORMULARIO
    const handleChange = (evento) => {

        const { name, value } = evento.target;

        setFormulario((actual) => ({
            ...actual,
            [name]: value
        }));
    };

    // VALIDAR LOS DATOS
    const validarFormulario = () => {

        const fecha_inicio = formulario.fecha_inicio.trim();
        const fecha_fin = formulario.fecha_fin.trim();
        const estado = formulario.estado.trim();

        if (!fecha_inicio) {
            return "La fecha de inicio es obligatoria";
        }

        if (!fecha_fin) {
            return "La fecha fin es obligatoria";
        }

        if (!estado) {
            return "El estado es obligatorio";
        }

        if (!/^[\p{L}\p{M}\s'-]+$/u.test(estado)) {
            return "El estado solo debe contener letras y espacios";
        }

        if (!formulario.id_empleado) {
            return "Debes seleccionar un empleado";
        }

        if (!formulario.id_producto) {
            return "Debes seleccionar un producto";
        }

        if (!formulario.id_materia_prima) {
            return "Debes seleccionar una materia prima";
        }

        return "";
    };

    // REGISTRAR O ACTUALIZAR LOTE
    const handleSubmit = async (evento) => {

        evento.preventDefault();
        setError("");

        const mensajeValidacion = validarFormulario();

        if (mensajeValidacion) {
            setError(mensajeValidacion);
            return;
        }

        setCargando(true);

        const datosLote_produccion = {
            fecha_inicio: formulario.fecha_inicio.trim(),
            fecha_fin: formulario.fecha_fin.trim(),
            estado: formulario.estado.trim(),
            id_empleado: Number(formulario.id_empleado),
            id_producto: Number(formulario.id_producto),
            id_materia_prima: Number(formulario.id_materia_prima)
        };

        try {

            let resultado;

            if (id) {
                resultado = await actualizarLote_produccionContext(
                    id,
                    datosLote_produccion
                );
            } else {
                resultado = await registrarLote_produccionContext(
                    datosLote_produccion
                );
            }

            if (resultado) {
                navigate("/lotes_produccion");
            } else {
                setError("No se pudo guardar el lote");
            }

        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="formulario-contenedor">

            <h2 className="formulario-titulo">
                {id ? "Editar lote" : "Registrar lote"}
            </h2>

            {error && <p className="mensaje-error">{error}</p>}

            <form
                className="formulario-lotes_produccion"
                onSubmit={handleSubmit}
                noValidate
            >

                <div className="campo-formulario">
                    <label>Fecha inicio:</label>
                    <input
                        type="date"
                        name="fecha_inicio"
                        value={formulario.fecha_inicio}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="campo-formulario">
                    <label>Fecha fin:</label>
                    <input
                        type="date"
                        name="fecha_fin"
                        value={formulario.fecha_fin}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="campo-formulario">
                    <label>Estado:</label>
                    <input
                        type="text"
                        name="estado"
                        value={formulario.estado}
                        onChange={handleChange}
                        required
                        placeholder="Ingrese el estado"
                    />
                </div>

                {/* SELECTOR DE EMPLEADOS */}
                <div className="campo-formulario">
                    <label>Empleado:</label>

                    <select
                        name="id_empleado"
                        value={formulario.id_empleado}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccione un empleado</option>

                        {empleados.map((empleado) => (
                            <option
                                key={empleado.id_empleado}
                                value={empleado.id_empleado}
                            >
                                {empleado.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                {/* SELECTOR DE PRODUCTOS */}
                <div className="campo-formulario">
                    <label>Producto:</label>

                    <select
                        name="id_producto"
                        value={formulario.id_producto}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccione un producto</option>

                        {productos.map((producto) => (
                            <option
                                key={producto.id_producto}
                                value={producto.id_producto}
                            >
                                {producto.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                {/* SELECTOR DE MATERIAS PRIMAS */}
                <div className="campo-formulario">
                    <label>Materia prima:</label>

                    <select
                        name="id_materia_prima"
                        value={formulario.id_materia_prima}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccione una materia prima</option>

                        {materias_primas.map((materia) => (
                            <option
                                key={materia.id_materia_prima}
                                value={materia.id_materia_prima}
                            >
                                {materia.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="botones-formulario">

                    <button
                        type="submit"
                        className="btn-guardar"
                        disabled={cargando}
                    >
                        {cargando
                            ? "Guardando..."
                            : id ? "Actualizar lote" : "Registrar lote"}
                    </button>

                    <button
                        type="button"
                        className="btn-volver"
                        onClick={() => navigate("/lotes_produccion")}
                    >
                        Volver
                    </button>

                </div>

            </form>
        </div>
    );
}

export default Lotes_produccionForm;
