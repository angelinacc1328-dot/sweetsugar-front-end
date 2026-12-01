import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useProductos } from "../context/ProductosContext";

import {obtenerProductoPorId,} from "../services/productosService";

function ProductosForm() {

    const [formulario, setFormulario] = useState({
        nombre: "",
        categoria: "",
        fecha_produccion: "",
        fecha_vencimiento: ""
    });

    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const id = searchParams.get("id");
    const {
    registrarProductoContext,
    actualizarProductoContext
} = useProductos();

    // Cargar datos cuando se edita un producto
    useEffect(() => {
        const cargarProductos = async () => {
            if (!id) return;

            try {
                const datos = await obtenerProductoPorId(id);
                setFormulario(datos);
            } catch (error) {
                console.error("Error al consultar producto", error);
                setError("No se pudieron cargar los datos del producto");
            }
        };

        cargarProductos();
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
        const categoria = formulario.categoria.trim();
        const fecha_produccion = formulario.fecha_produccion.trim();
        const fecha_vencimiento = formulario.fecha_vencimiento.trim();


        // Validar nombre
        if (!nombre) {
            return "El nombre es obligatorio";
        }

        if (!/^[\p{L}\p{M}\s'-]+$/u.test(nombre)) {
            return "El nombre solo debe contener letras y espacios";
        }

        // Validar categoria
        if (!categoria) {
            return "la categoria es obligatoria";
        }

        // Validar fecha produccion
        if (!fecha_produccion) {
            return "la fecha de produccion es obligatoria";
        }
        

        if (!fecha_vencimiento) {
            return "la fecha de vencimiento es obligatoria";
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

        const datosProducto = {
            nombre: formulario.nombre.trim(),
            categoria: formulario.categoria.trim(),
            fecha_produccion: formulario.fecha_produccion.trim(),
            fecha_vencimiento: formulario.fecha_vencimiento.trim()

        };

        try {
            let resultado;
            if (id) {
               resultado = await actualizarProductoContext(id, datosProducto);
            } else {
                resultado = await registrarProductoContext(datosProducto);
            }

            if (resultado) {
    navigate("/productos");
}

} finally {
            setCargando(false);
        }
    };

    return (
        <div className="formulario-contenedor">

            <h2 className="formulario-titulo">
                {id ? "Editar producto" : "Registrar producto"}
            </h2>

            {error && <p className="mensaje-error">{error}</p>}

            <form
                className="formulario-productos"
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
                    <label>categoria:</label>
                    <input
                        type="text"
                        name="categoria"
                        value={formulario.categoria || ""}
                        onChange={handleChange}
                        required
                        placeholder="ingrese la categoria"
                    />
                </div>

                <div className="campo-formulario">
                    <label>Fecha produccion:</label>
                    <input
                        type="date"
                        name="fecha_produccion"
                        value={formulario.fecha_produccion || ""}
                        onChange={handleChange}
                        required
                        
                    
                    />
                </div>
            
            <div className="campo-formulario">
                    <label>Fecha vencimiento:</label>
                    <input
                        type="date"
                        name="fecha_vencimiento"
                        value={formulario.fecha_vencimiento || ""}
                        onChange={handleChange}
                        required
                        
                        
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
                            : id ? "Actualizar producto" : "Registrar producto"}
                    </button>

                    <button
                        type="button"
                        className="btn-volver"
                        onClick={() => navigate("/productos")}
                    >
                        Volver
                    </button>

                </div>

            </form>

        </div>
    );
}

export default ProductosForm;