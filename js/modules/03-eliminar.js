import { eliminarTarea } from "../services/02-tareas.js";
import { mostrarToast } from "../services/03-toast.js";
import { mostrarTareas } from "./01-listar.js";

const contenedor = document.getElementById('lista-tareas');

export function inciarEliminar() {
    contenedor.addEventListener('click', async (e) => {
        const boton = e.target.closest('button');

        if (!boton || boton.dataset.accion !== "eliminar") return;

        const id = Number(boton.dataset.id);

        try {
            await eliminarTarea(id);
            await mostrarTareas();
            mostrarToast("Tarea Eliminada Correctamente");
        } catch (error) {
            console.error('Error al eliminar la tarea:', error);
            mostrarToast("Error al eliminar la tarea", "error");
        }
    });
}