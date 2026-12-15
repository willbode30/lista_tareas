import { editarTarea } from  "../services/02-tareas.js";
import { mostrarToast } from "../services/03-toast.js";
import { mostrarTareas } from "./01-listar.js";

const contenedor = document.getElementById("lista-tareas");

export function iniciarEditar() {
    contenedor.addEventListener("click", async (e) => {
        const elemento = e.target.closest("[data-accion]"); //selecciona el elemento más cercano que tenga el atributo data-accion
        if (!elemento) return; //si no hay elemento, salir de la función

        const id = Number(elemento.dataset.id); 
        const accion = elemento.dataset.accion;

        try {
            if (accion === "completar") {
                await editarTarea(id, {completada: elemento.checked})
                await mostrarTareas();
                mostrarToast("Tarea actualizada correctamente");
            }

            if (accion === "editar") {
                const nuevoTitulo = prompt("Editar Tarea: ", elemento.dataset.titulo);
                if (nuevoTitulo === null || !nuevoTitulo.trim()) return;

                await editarTarea(id, { titulo: nuevoTitulo.trim() });
                await mostrarTareas();
                mostrarToast("Tarea actualizada correctamente");
            }
        } catch (error) {
            console.log("Error al editar la tarea: ", error)
            mostrarToast("Error al editar la tarea", "error");
        }
    });
}