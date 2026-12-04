import { createContext,useContext,useState,useCallback } from "react";
import { obtenerMaterias_primas,eliminarMateria_prima,crearMateria_prima,actualizarMateria_prima} from "../services/materias_primasService";


const materias_primasContext = createContext();

export function Materias_primasProvider({children})//children representan los componentes que estarn adentro del proveedor y podran acceder a la info compartida
{
const [materias_primas, setMaterias_primas] = useState([]);//compartimos la información y las funciones que utilizan esos componentes.
const[error, setError] =useState("");
const[cargando ,setCargando]= useState(false);


const cargarMaterias_primas = useCallback(async () => {
        try {
            setCargando(true);
            setError("");

            const datos = await obtenerMaterias_primas();
            setMaterias_primas(datos);

        } catch (error) {
            console.error("Error al obtener materias primas", error);
            setError("No se pudieron cargar loa materias primas");

        } finally {
            setCargando(false);
        }
    }, []);

    // Eliminar una materia
    const eliminarMateria_primaContext = async (id) => {
        try {
            setError("");

            await eliminarMateria_prima(id);

            setMaterias_primas((materias_primasActuales) =>
                materias_primasActuales.filter(
                    (materia_prima) => materia_prima.id_materia_prima !== Number (id)
                )
            );

        } catch (error) {
            console.error("Error al eliminar la materia", error);
            setError("No se pudo eliminar la materia");
        }
    };

// Registrar una nueva materia
const registrarMateria_primaContext = async (materia_prima) => {
    try {
        setError("");

        const nuevoMateria_prima = await crearMateria_prima(materia_prima);

        setMaterias_primas((materias_primasActuales) => [
            ...materias_primasActuales,
            nuevoMateria_prima
        ]);

        return true;

    } catch (error) {
        console.error("Error al registrar materia", error);
        setError("No se pudo registrar la materia");
        return false;
    }
};



// Actualizar una materia existente
const actualizarMateria_primaContext = async (id, materia_prima) => {
    try {
        setError("");

        const materia_primaActualizado = await actualizarMateria_prima(id, materia_prima);

        setMaterias_primas((materias_primasActuales) =>
            materias_primasActuales.map((actual) =>
                actual.id_materia_prima === Number(id)
                    ? materia_primaActualizado
                    : actual
            )
        );

        return true;

    } catch (error) {
        console.error("Error al actualizar materia", error);
        setError("No se pudo actualizar la materia");
        return false;
    }
}; 
    //map()recorre las materias y, cuando encuentra el ID correspondiente, reemplaza ese elemento por materiaActualizado.

return(
    <materias_primasContext.Provider
    value={{
        materias_primas,
        error,
        cargando,
        cargarMaterias_primas,
        eliminarMateria_primaContext,
        registrarMateria_primaContext,
        actualizarMateria_primaContext
    }}
    >
    {children}
    </materias_primasContext.Provider>
);
}
//utlilza el contexto

// eslint-disable-next-line react-refresh/only-export-components
export function useMaterias_primas(){
return useContext(materias_primasContext);
}