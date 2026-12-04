import { createContext,useContext,useState,useCallback } from "react";
import { obtenerProductos,eliminarProducto,crearProducto,actualizarProducto} from "../services/productosService";


const productosContext = createContext();

export function ProductosProvider({children})//children representan los componentes que estarn adentro del proveedor y podran acceder a la info compartida
{
const [productos, setProductos] = useState([]);//compartimos la información y las funciones que utilizan esos componentes.
const[error, setError] =useState("");
const[cargando ,setCargando]= useState(false);


const cargarProductos = useCallback(async () => {
        try {
            setCargando(true);
            setError("");

            const datos = await obtenerProductos();
            setProductos(datos);

        } catch (error) {
            console.error("Error al obtener productos", error);
            setError("No se pudieron cargar los productos");

        } finally {
            setCargando(false);
        }
    }, []);

    // Eliminar un producto
    const eliminarProductoContext = async (id) => {
        try {
            setError("");

            await eliminarProducto(id);

            setProductos((productosActuales) =>
                productosActuales.filter(
                    (producto) => producto.id_producto !== Number (id)
                )
            );

        } catch (error) {
            console.error("Error al eliminar el producto", error);
            setError("No se pudo eliminar el producto");
        }
    };

// Registrar un nuevo producto
const registrarProductoContext = async (producto) => {
    try {
        setError("");

        const nuevoProducto = await crearProducto(producto);

        setProductos((productosActuales) => [
            ...productosActuales,
            nuevoProducto
        ]);

        return true;

    } catch (error) {
        console.error("Error al registrar producto", error);
        setError("No se pudo registrar el producto");
        return false;
    }
};


// Actualizar un producto existente
const actualizarProductoContext = async (id, producto) => {
    try {
        setError("");

        const productoActualizado = await actualizarProducto(id, producto);

        setProductos((productosActuales) =>
            productosActuales.map((actual) =>
                actual.id_producto  === Number(id)
                    ? productoActualizado
                    : actual
            )
        );

        return true;

    } catch (error) {
        console.error("Error al actualizar producto", error);
        setError("No se pudo actualizar el producto");
        return false;
    }
}; 
    //map()recorre los empleados y, cuando encuentra el ID correspondiente, reemplaza ese elemento por clienteActualizado.

return(
    <productosContext.Provider
    value={{
        productos,
        error,
        cargando,
        cargarProductos,
        eliminarProductoContext,
        registrarProductoContext,
        actualizarProductoContext
    }}
    >
    {children}
    </productosContext.Provider>
);
}
//utlilza el contexto

// eslint-disable-next-line react-refresh/only-export-components
export function useProductos(){
return useContext(productosContext);
}
