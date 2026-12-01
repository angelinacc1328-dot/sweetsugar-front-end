import { useEffect } from "react";
import { useProvedores } from "../context/ProvedoresContext";
import { useNavigate } from "react-router-dom";



function ProvedoresLista()
{
const navigate = useNavigate();
const {
    provedores,//obtiene lista compartida de empleadoscontext
    error,//obtiene el mensaje de error compartido
    cargarProvedores,//funcion q consulta al backend
    eliminarProvedorContext//elimina empleado y actualiza la lista
} = useProvedores();

//DELETE
const handleEliminar = async (id) =>{
    const confirmar = window.confirm("¿Desea eliminar al provedor?");

    if (!confirmar) {
        return;
    }

    await eliminarProvedorContext(id);
};

//GET

useEffect (() =>{//se ejecuta cuando se monta un componente y cargar empleados consulta back
    
    cargarProvedores();

},[]);//use effect  ejecuta la consulta al montarce el componente


return (
        <div className="provedores-contenedor">

            <h2 className="provedores-titulo">Lista de provedores</h2>

            {error && <p className="mensaje-error">{error}</p>}

            <div className="provedores-encabezado">
                <p>Total de provedores: {provedores.length}</p>

                <button
                    className="btn-registrar"
                    onClick={() => navigate("/provedores/formulario")}
                >
                    + Registrar provedor
                </button>
            </div>

            <div className="tabla-contenedor">
                <table className="tabla-provedores">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Contacto</th>
                            <th>Certificaciones</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {provedores.map((provedor) => (//recorre el arreglo y agrega una fila a la tabla por cada registro
                            <tr key={provedor.id_empleado}>
                                <td>{provedor.id_empleado}</td>
                                <td>{provedor.nombre}</td>
                                <td>{provedor.contacto}</td>
                                <td>{provedor.certificaciones}</td>
                            
                                <td className="acciones">

                                    <button
                                        className="btn-editar"
                                        onClick={() => navigate(`/provedores/formulario?id=${provedor.id_provedor}`)}
                                    >
                                        ✏️
                                    </button>

                                    <button
                                        className="btn-eliminar"
                                        onClick={() => handleEliminar(provedor.id_provedor)}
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

export default ProvedoresLista;

