
import { useEffect, useState } from "react";
import { useMaterias_primas } from "../context/Materias_primasContext";
import { useNavigate } from "react-router-dom";
import { obtenerProvedores } from "../services/provedoresService";

function Materias_primasLista() {

    const navigate = useNavigate();

    const {
        materias_primas,
        error,
        cargarMaterias_primas,
        eliminarMateria_primaContext
    } = useMaterias_primas();

    const [provedores, setProvedores] = useState([]);

    // Cargar proveedores
    useEffect(() => {
        const cargarProvedores = async () => {
            try {
                const datos = await obtenerProvedores();
                setProvedores(datos);
            } catch (error) {
                console.error("Error al cargar proveedores:", error);
            }
        };

        cargarProvedores();
    }, []);

    // Buscar nombre del proveedor mediante su ID
    const obtenerNombreProvedor = (id_provedor) => {
        const provedor = provedores.find(
            (p) => p.id_provedor === id_provedor
        );

        return provedor ? provedor.nombre : "Sin proveedor";
    };

    // DELETE
    const handleEliminar = async (id) => {
        const confirmar = window.confirm("¿Desea eliminar la materia?");

        if (!confirmar) {
            return;
        }

        await eliminarMateria_primaContext(id);
    };

    // GET
    useEffect(() => {
    cargarMaterias_primas();
}, [cargarMaterias_primas]);

    return (
        <div className="materias_primas-contenedor">

            <h2 className="materias_primas-titulo">
                Lista de materias primas
            </h2>

            {error && <p className="mensaje-error">{error}</p>}

            <div className="materias_primas-encabezado">
                <p>Total de materias primas: {materias_primas.length}</p>

                <button
                    className="btn-registrar"
                    onClick={() => navigate("/materias_primas/formulario")}
                >
                    + Registrar materia
                </button>
            </div>

            <div className="tabla-contenedor">
                <table className="tabla-materias_primas">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Fecha_recepcion</th>
                            <th>Estado_aprobacion</th>
                            <th>Proveedor</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {materias_primas.map((materia_prima) => (

                            <tr key={materia_prima.id_materia_prima}>
                                <td>{materia_prima.id_materia_prima}</td>
                                <td>{materia_prima.nombre}</td>
                                <td>{materia_prima.fecha_recepcion}</td>
                                <td>{materia_prima.estado_aprobacion}</td>

                                <td>
                                    {obtenerNombreProvedor(
                                        materia_prima.id_provedor
                                    )}
                                </td>

                                <td className="acciones">

                                    <button
                                        className="btn-editar"
                                        onClick={() => navigate(
                                            `/materias_primas/formulario?id=${materia_prima.id_materia_prima}`
                                        )}
                                    >
                                        ✏️
                                    </button>

                                    <button
                                        className="btn-eliminar"
                                        onClick={() => handleEliminar(
                                            materia_prima.id_materia_prima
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

export default Materias_primasLista;
