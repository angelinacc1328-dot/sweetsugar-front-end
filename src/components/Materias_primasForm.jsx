
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMaterias_primas } from "../context/Materias_primasContext";

import {
    obtenerMateria_primaPorId
} from "../services/materias_primasService";

import {
    obtenerProvedores
} from "../services/provedoresService";

function Materias_primasForm() {

    const [formulario, setFormulario] = useState({
        nombre: "",
        fecha_recepcion: "",
        estado_aprobacion: "",
        id_provedor: ""
    });

    const [provedores, setProvedores] = useState([]);
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");

    const {
        registrarMateria_primaContext,
        actualizarMateria_primaContext
    } = useMaterias_primas();

    // Cargar proveedores
    useEffect(() => {
        const cargarProvedores = async () => {
            try {
                const datos = await obtenerProvedores();
                setProvedores(datos);
            } catch (error) {
                console.error("Error al cargar proveedores:", error);
                setError("No se pudieron cargar los proveedores");
            }
        };

        cargarProvedores();
    }, []);

    // Cargar materia prima cuando se edita
    useEffect(() => {
        const cargarMaterias_primas = async () => {
            if (!id) return;

            try {
                const datos = await obtenerMateria_primaPorId(id);

                setFormulario({
                    nombre: datos.nombre || "",
                    fecha_recepcion: datos.fecha_recepcion || "",
                    estado_aprobacion: datos.estado_aprobacion || "",
                    id_provedor: datos.id_provedor || ""
                });

            } catch (error) {
                console.error("Error al consultar materia", error);
                setError("No se pudieron cargar los datos de la materia");
            }
        };

        cargarMaterias_primas();
    }, [id]);

    // Actualizar los campos del formulario
    const handleChange = (evento) => {
        const { name, value } = evento.target;

        setFormulario((actual) => ({
            ...actual,
            [name]: value
        }));
    };

    // Validar los datos
    const validarFormulario = () => {

        const nombre = formulario.nombre.trim();
        const fecha_recepcion = formulario.fecha_recepcion.trim();
        const estado_aprobacion = formulario.estado_aprobacion.trim();

        if (!nombre) {
            return "El nombre es obligatorio";
        }

        if (!/^[\p{L}\p{M}\s'-]+$/u.test(nombre)) {
            return "El nombre solo debe contener letras y espacios";
        }

        if (!fecha_recepcion) {
            return "La fecha es obligatoria";
        }

        if (!estado_aprobacion) {
            return "El estado es obligatorio";
        }

        if (!formulario.id_provedor) {
            return "Debe seleccionar un proveedor";
        }

        return "";
    };

    // Registrar o actualizar materia
    const handleSubmit = async (evento) => {
        evento.preventDefault();
        setError("");

        const mensajeValidacion = validarFormulario();

        if (mensajeValidacion) {
            setError(mensajeValidacion);
            return;
        }

        setCargando(true);

        const datosMateria_prima = {
            nombre: formulario.nombre.trim(),
            fecha_recepcion: formulario.fecha_recepcion.trim(),
            estado_aprobacion: formulario.estado_aprobacion.trim(),
            id_provedor: Number(formulario.id_provedor)
        };

        try {
            let resultado;

            if (id) {
                resultado = await actualizarMateria_primaContext(
                    id,
                    datosMateria_prima
                );
            } else {
                resultado = await registrarMateria_primaContext(
                    datosMateria_prima
                );
            }

            if (resultado) {
                navigate("/materias_primas");
            }

        } catch (error) {
            console.error("Error al guardar materia prima:", error);
            setError("No se pudo guardar la materia prima");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="formulario-contenedor">

            <h2 className="formulario-titulo">
                {id ? "Editar materia" : "Registrar materia"}
            </h2>

            {error && <p className="mensaje-error">{error}</p>}

            <form
                className="formulario-materias_primas"
                onSubmit={handleSubmit}
                noValidate
            >

                <div className="campo-formulario">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        name="nombre"
                        value={formulario.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Ingrese el nombre"
                    />
                </div>

                <div className="campo-formulario">
                    <label>Fecha recepción:</label>
                    <input
                        type="date"
                        name="fecha_recepcion"
                        value={formulario.fecha_recepcion}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="campo-formulario">
                    <label>Estado aprobación:</label>
                    <input
                        type="text"
                        name="estado_aprobacion"
                        value={formulario.estado_aprobacion}
                        onChange={handleChange}
                        required
                        placeholder="Ejemplo: Aprobada"
                    />
                </div>

                <div className="campo-formulario">
                    <label>Proveedor:</label>

                    <select
                        name="id_provedor"
                        value={formulario.id_provedor}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccione un proveedor</option>

                        {provedores.map((provedor) => (
                            <option
                                key={provedor.id_provedor}
                                value={provedor.id_provedor}
                            >
                                {provedor.nombre}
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
                            : id ? "Actualizar materia" : "Registrar materia"}
                    </button>

                    <button
                        type="button"
                        className="btn-volver"
                        onClick={() => navigate("/materias_primas")}
                    >
                        Volver
                    </button>

                </div>

            </form>

        </div>
    );
}

export default Materias_primasForm;
