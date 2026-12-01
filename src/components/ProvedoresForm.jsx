import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useProvedores } from "../context/ProvedoresContext";
import {obtenerProvedorPorId,} from "../services/provedoresService";

function ProvedoresForm() {

    const [formulario, setFormulario] = useState({
        nombre: "",
        contacto: "",
        certificaciones: ""
    });

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");
    const {
    registrarProvedorContext,
    actualizarProvedorContext
} = useProvedores();

    // Cargar datos cuando se edita un provedor
    useEffect(() => {
        const cargarProvedores = async () => {
            if (!id) return;

            try {
                const datos = await obtenerProvedorPorId(id);
                setFormulario(datos);
            } catch (error) {
                console.error("Error al consultar provedor", error);
                setError("No se pudieron cargar los datos del provedor");
            }
        };

        cargarProvedores();
    }, [id]);

    // Actualizar los campos del formulario
    const handleChange = (evento) => {
        const { name, value } = evento.target;

        setFormulario((actual) => ({
            ...actual,
            [name]: value
        }));
    };

    // Validar los datos antes de guardar
    const validarFormulario = () => {

        const nombre = formulario.nombre.trim();
        const contacto = formulario.contacto.trim();
        const certificaciones = formulario.certificaciones.trim();

        // Validar nombre
        if (!nombre) {
            return "El nombre es obligatorio";
        }

        if (!/^[\p{L}\p{M}\s'-]+$/u.test(nombre)) {
            return "El nombre solo debe contener letras y espacios";
        }

        // Validar cargo
        if (!contacto) {
            return "El contacto es obligatorio";
        }
        
        if (!/^\d{10}$/.test(contacto.trim())) {
            return "El contacto debe contener exactamente 10 números";
        }


        // Validar area
        if (!certificaciones) {
            return "la certificcion es obligatoria";
        }

        return "";
    };

    // Registrar o actualizar cliente
    const handleSubmit = async (evento) => {
        evento.preventDefault();
        setError("");

        const mensajeValidacion = validarFormulario();

        if (mensajeValidacion) {
            setError(mensajeValidacion);
            return;
        }

        setCargando(true);

        const datosProvedor = {
            nombre: formulario.nombre.trim(),
            contacto: formulario.contacto.trim(),
            certificaciones: formulario.certificaciones.trim()
        };

        try {
            let resultado;
            if (id) {
               resultado = await actualizarProvedorContext(id, datosProvedor);
            } else {
                resultado = await registrarProvedorContext(datosProvedor);
            }

            if (resultado) {
    navigate("/provedores");
}

}
            finally {
            setCargando(false);
        }
    };

    return (
        <div className="formulario-contenedor">

            <h2 className="formulario-titulo">
                {id ? "Editar provedor" : "Registrar provedor"}
            </h2>

            {error && <p className="mensaje-error">{error}</p>}

            <form
                className="formulario-provedores"
                onSubmit={handleSubmit}
                noValidate
            >

                <div className="campo-formulario">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        name="nombre"
                        value={formulario.nombre || ""}
                        onChange={handleChange}
                        required
                        placeholder="Ingrese el nombre"
                    />
                </div>

                <div className="campo-formulario">
                    <label>contacto:</label>
                    <input
                        type="text"
                        name="contacto"
                        value={formulario.contacto|| ""}
                        onChange={handleChange}
                        required
                        placeholder="ingrese el contacto"
                    />
                </div>

                <div className="campo-formulario">
                    <label>Certificaciones:</label>
                    <input
                        type="text"
                        name="certificaciones"
                        value={formulario.certificaciones || ""}
                        onChange={handleChange}
                        required
                        placeholder="Ingrese la certificacion"
                    />
                </div>

                <div className="botones-formulario">

                    <button
                        type="submit"
                        className="btn-guardar"
                        disabled={cargando}
                    >
                        {cargando
                            ? "Guardando..."
                            : id ? "Actualizar provedor" : "Registrar provedor"}
                    </button>

                    <button
                        type="button"
                        className="btn-volver"
                        onClick={() => navigate("/provedores")}
                    >
                        Volver
                    </button>

                </div>

            </form>

        </div>
    );
}

export default ProvedoresForm;