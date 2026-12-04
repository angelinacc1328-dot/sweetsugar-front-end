import { createContext,useContext,useState,useCallback } from "react";
import { obtenerLotes_produccion,eliminarLote_produccion,crearLote_produccion,actualizarLote_produccion} from "../services/lotes_produccionService";


const lotes_produccionContext = createContext();

export function Lotes_produccionProvider({children})//children representan los componentes que estarn adentro del proveedor y podran acceder a la info compartida
{
const [lotes_produccion, setLotes_produccion] = useState([]);//compartimos la información y las funciones que utilizan esos componentes.
const[error, setError] =useState("");
const[cargando ,setCargando]= useState(false);


const cargarLotes_produccion = useCallback(async () => {
        try {
            setCargando(true);
            setError("");

            const datos = await obtenerLotes_produccion();
            setLotes_produccion(datos);

        } catch (error) {
            console.error("Error al obtener lotes", error);
            setError("No se pudieron cargar los lotes");

        } finally {
            setCargando(false);
        }
    }, []);

    // Eliminar un empleado
    const eliminarLote_produccionContext = async (id) => {
        try {
            setError("");

            await eliminarLote_produccion(id);

            setLotes_produccion((lotes_produccionActuales) =>
                lotes_produccionActuales.filter(
                    (lote_produccion) => lote_produccion.id_lote_produccion  !== Number (id)
                )
            );

        } catch (error) {
            console.error("Error al eliminar el lote", error);
            setError("No se pudo eliminar el lote");
        }
    };

// Registrar un nuevo lote
const registrarLote_produccionContext = async (lote_produccion) => {
    try {
        setError("");

        const nuevoLote_produccion = await crearLote_produccion(lote_produccion);

        setLotes_produccion((lotes_produccionActuales) => [
            ...lotes_produccionActuales,
            nuevoLote_produccion
        ]);

        return true;

    } catch (error) {
        console.error("Error al registrar lote", error);
        setError("No se pudo registrar el lote");
        return false;
    }
};


// Actualizar un lote existente
const actualizarLote_produccionContext = async (id, lote_produccion) => {
    try {
        setError("");

        const lote_produccionActualizado = await actualizarLote_produccion(id, lote_produccion);

        setLotes_produccion((lotes_produccionActuales) =>
            lotes_produccionActuales.map((actual) =>
                actual.id_lote_produccion === Number(id)
                    ? lote_produccionActualizado
                    : actual
            )
        );

        return true;

    } catch (error) {
        console.error("Error al actualizar lote", error);
        setError("No se pudo actualizar el lote");
        return false;
    }
}; 
    //map()recorre los lote y, cuando encuentra el ID correspondiente, reemplaza ese elemento por clienteActualizado.

return(
    <lotes_produccionContext.Provider
    value={{
        lotes_produccion,
        error,
        cargando,
        cargarLotes_produccion,
        eliminarLote_produccionContext,
        registrarLote_produccionContext,
        actualizarLote_produccionContext
    }}
    >
    {children}
    </lotes_produccionContext.Provider>
);
}
//utlilza el contexto

// eslint-disable-next-line react-refresh/only-export-components
export function useLotes_produccion(){
return useContext(lotes_produccionContext);
}
