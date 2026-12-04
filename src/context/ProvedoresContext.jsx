import { createContext,useContext,useState,useCallback } from "react";
import { obtenerProvedores,eliminarProvedor,crearProvedor,actualizarProvedor} from "../services/provedoresService";


const provedoresContext = createContext();

export function ProvedoresProvider({children})//children representan los componentes que estarn adentro del proveedor y podran acceder a la info compartida
{
const [provedores, setProvedores] = useState([]);//compartimos la información y las funciones que utilizan esos componentes.
const[error, setError] =useState("");
const[cargando ,setCargando]= useState(false);


const cargarProvedores = useCallback(async () => {
        try {
            setCargando(true);
            setError("");

            const datos = await obtenerProvedores();
            setProvedores(datos);

        } catch (error) {
            console.error("Error al obtener provedores", error);
            setError("No se pudieron cargar los provedores");

        } finally {
            setCargando(false);
        }
    }, []);

    // Eliminar un provedor
    const eliminarProvedorContext = async (id) => {
        try {
            setError("");

            await eliminarProvedor(id);

            setProvedores((provedoresActuales) =>
                provedoresActuales.filter(
                    (provedor) => provedor.id_provedor!== Number (id)
                )
            );

        } catch (error) {
            console.error("Error al eliminar el provedor", error);
            setError("No se pudo eliminar el provedor");
        }
    };

// Registrar un nuevo provedor
const registrarProvedorContext = async (provedor) => {
    try {
        setError("");

        const nuevoProvedor = await crearProvedor(provedor);

        setProvedores((provedoresActuales) => [
            ...provedoresActuales,
            nuevoProvedor
        ]);

        return true;

    } catch (error) {
        console.error("Error al registrar provedor", error);
        setError("No se pudo registrar el provedor");
        return false;
    }
};


// Actualizar un empleado existente
const actualizarProvedorContext = async (id, provedor) => {
    try {
        setError("");

        const provedorActualizado = await actualizarProvedor(id, provedor);

        setProvedores((provedoresActuales) =>
            provedoresActuales.map((actual) =>
                actual.id_provedor === Number(id)
                    ? provedorActualizado
                    : actual
            )
        );

        return true;

    } catch (error) {
        console.error("Error al actualizar provedor", error);
        setError("No se pudo actualizar el provedor");
        return false;
    }
}; 
    //map()recorre los empleados y, cuando encuentra el ID correspondiente, reemplaza ese elemento por clienteActualizado.

return(
    <provedoresContext.Provider
    value={{
        provedores,
        error,
        cargando,
        cargarProvedores,
        eliminarProvedorContext,
        registrarProvedorContext,
        actualizarProvedorContext
    }}
    >
    {children}
    </provedoresContext.Provider>
);
}
//utlilza el contexto

// eslint-disable-next-line react-refresh/only-export-components
export function useProvedores(){
return useContext(provedoresContext);
}
