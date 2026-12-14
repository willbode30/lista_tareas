import { listarTareas } from '../services/02-tareas.js';

const contenedor = document.getElementById('lista-tareas');

export async function mostrarTareas() {
    const tareas = await listarTareas();

    contenedor.innerHTML = '';

    tareas.forEach(tarea => {
        const li = document.createElement('li');
        const span = document.createElement('span');

        span.textContent = tarea.titulo;

        const btnEliminar = document.createElement('button'); //nuevo botón

        btnEliminar.textContent = 'Eliminar'; //texto del botón
        btnEliminar.dataset.id = tarea.id; //asignar id de la tarea al botón
        btnEliminar.dataset.accion = 'eliminar'; //asignar acción al botón

        li.append(span, " ", btnEliminar); //agregar el botón al li
        contenedor.appendChild(li);
    });
}