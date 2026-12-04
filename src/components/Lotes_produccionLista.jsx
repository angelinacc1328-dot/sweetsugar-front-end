
import { useEffect, useState } from "react";
import { useLotes_produccion } from "../context/Lotes_produccionContext";
import { useNavigate } from "react-router-dom";

import { obtenerEmpleados } from "../services/empleadosService";
import { obtenerProductos } from "../services/productosService";
import { obtenerMaterias_primas } from "../services/materias_primasService";

function Lotes_produccionLista() {

    const navigate = useNavigate();

    const {
        lotes_produccion,
        error,
        cargarLotes_produccion,
        eliminarLote_produccionContext
    } = useLotes_produccion();

    // Estados para almacenar los datos relacionados
    const [empleados, setEmpleados] = useState([]);
    const [productos, setProductos] = useState([]);
    const [materias_primas, setMaterias_primas] = useState([]);

    // DELETE
    const handleEliminar = async (id) => {
        const confirmar = window.confirm("¿Desea eliminar el lote?");

        if (!confirmar) {
            return;
        }

        await eliminarLote_produccionContext(id);
    };

    // GET
    useEffect(() => {

        cargarLotes_produccion();

        const cargarDatosRelacionados = async () => {
            try {
                const [
                    listaEmpleados,
                    listaProductos,
                    listaMaterias
                ] = await Promise.all([
                    obtenerEmpleados(),
                    obtenerProductos(),
                    obtenerMaterias_primas()
                ]);

                setEmpleados(listaEmpleados);
                setProductos(listaProductos);
                setMaterias_primas(listaMaterias);

            } catch (error) {
                console.error(
                    "Error al cargar los datos relacionados:",
                    error
                );
            }
        };

        cargarDatosRelacionados();

    }, [cargarLotes_produccion]);

    // Buscar nombres mediante los IDs
    const obtenerNombreEmpleado = (id) => {
        const empleado = empleados.find(
            (empleado) => empleado.id_empleado === id
        );

        return empleado ? empleado.nombre : "Sin empleado";
    };

    const obtenerNombreProducto = (id) => {
        const producto = productos.find(
            (producto) => producto.id_producto === id
        );

        return producto ? producto.nombre : "Sin producto";
    };

    const obtenerNombreMateriaPrima = (id) => {
        const materia = materias_primas.find(
            (materia) => materia.id_materia_prima === id
        );

        return materia ? materia.nombre : "Sin materia prima";
    };

    return (
        <div className="lotes_produccion-contenedor">

            <h2 className="lotes_produccion-titulo">
                Lista de lotes
            </h2>

            {error && <p className="mensaje-error">{error}</p>}

            <div className="lotes_produccion-encabezado">

                <p>Total de lotes: {lotes_produccion.length}</p>

                <button
                    className="btn-registrar"
                    onClick={() => navigate("/lotes_produccion/formulario")}
                >
                    + Registrar lote
                </button>

            </div>

            <div className="tabla-contenedor">

                <table className="tabla-lotes_produccion">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Fecha_inicio</th>
                            <th>Fecha_fin</th>
                            <th>Estado</th>
                            <th>Empleado</th>
                            <th>Producto</th>
                            <th>Materia prima</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {lotes_produccion.map((lote_produccion) => (

                            <tr key={lote_produccion.id_lote_produccion}>

                                <td>{lote_produccion.id_lote_produccion}</td>

                                <td>{lote_produccion.fecha_inicio}</td>

                                <td>{lote_produccion.fecha_fin}</td>

                                <td>{lote_produccion.estado}</td>

                                <td>
                                    {obtenerNombreEmpleado(
                                        lote_produccion.id_empleado
                                    )}
                                </td>

                                <td>
                                    {obtenerNombreProducto(
                                        lote_produccion.id_producto
                                    )}
                                </td>

                                <td>
                                    {obtenerNombreMateriaPrima(
                                        lote_produccion.id_materia_prima
                                    )}
                                </td>

                                <td className="acciones">

                                    <button
                                        className="btn-editar"
                                        onClick={() => navigate(
                                            `/lotes_produccion/formulario?id=${lote_produccion.id_lote_produccion}`
                                        )}
                                    >
                                        ✏️
                                    </button>

                                    <button
                                        className="btn-eliminar"
                                        onClick={() => handleEliminar(
                                            lote_produccion.id_lote_produccion
                                        )}
                                    >
                                        🗑️
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Lotes_produccionLista;
