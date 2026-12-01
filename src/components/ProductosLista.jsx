import { useEffect } from "react";
import { useProductos } from "../context/ProductosContext";
import { useNavigate } from "react-router-dom";



function ProductosLista()
{
const navigate = useNavigate();
const {
    productos,//obtiene lista compartida de productoscontext
    error,//obtiene el mensaje de error compartido
    cargarProductos,//funcion q consulta al backend
    eliminarProductoContext//elimina producto y actualiza la lista
} = useProductos();

//DELETE
const handleEliminar = async (id) =>{
    const confirmar = window.confirm("¿Desea eliminar al producto?");

    if (!confirmar) {
        return;
    }

    await eliminarProductoContext(id);
};

//GET

useEffect (() =>{//se ejecuta cuando se monta un componente y cargar productos consulta back
    
    cargarProductos();

},[]);//use effect  ejecuta la consulta al montarce el componente


return (
        <div className="productos-contenedor">

            <h2 className="productos-titulo">Lista de productos</h2>

            {error && <p className="mensaje-error">{error}</p>}

            <div className="productos-encabezado">
                <p>Total de productos: {productos.length}</p>

                <button
                    className="btn-registrar"
                    onClick={() => navigate("/productos/formulario")}
                >
                    + Registrar producto
                </button>
            </div>

            <div className="tabla-contenedor">
                <table className="tabla-productos">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Categoria</th>
                            <th>Fecha_produccion</th>
                            <th>Fecha_vencimiento</th>
                        </tr>
                    </thead>

                    <tbody>
                        {productos.map((producto) => (//recorre el arreglo y agrega una fila a la tabla por cada registro
                            <tr key={producto.id_producto}>
                                <td>{producto.id_producto}</td>
                                <td>{producto.nombre}</td>
                                <td>{producto.categoria}</td>
                                <td>{producto.fecha_produccion}</td>
                                <td>{producto.fecha_vencimiento}</td>
                            
                                <td className="acciones">

                                    <button
                                        className="btn-editar"
                                        onClick={() => navigate(`/productos/formulario?id=${producto.id_producto}`)}
                                    >
                                        ✏️
                                    </button>

                                    <button
                                        className="btn-eliminar"
                                        onClick={() => handleEliminar(producto.id_producto)}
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

export default ProductosLista;