import { listarTareas } from '../services/02-tareas.js';

const contenedor = document.getElementById('lista-tareas');

export async function mostrarTareas() {
    const tareas = await listarTareas();

    contenedor.innerHTML = '';

    tareas.forEach(tarea => {

        const li = document.createElement('li');

        // Crear el check para marcar la tarea como completada
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = tarea.completada;
        check.dataset.id = tarea.id;
        check.dataset.accion = 'completar';

        const span = document.createElement('span');
        span.textContent = tarea.titulo;
        if (tarea.completada) span.style.textDecoration = 'line-through'; //tachar el texto si la tarea está completada

        const btnEditar = document.createElement('button'); //nuevo botón
        btnEditar.textContent = 'Editar'; //texto del botón
        btnEditar.dataset.id = tarea.id; //asignar id de la tarea al botón
        btnEditar.dataset.accion = 'editar'; //asignar acción al botón
        btnEditar.dataset.titulo = tarea.titulo; //asignar título de la tarea al botón

        const btnEliminar = document.createElement('button'); //nuevo botón
        btnEliminar.textContent = 'Eliminar'; //texto del botón
        btnEliminar.dataset.id = tarea.id; //asignar id de la tarea al botón
        btnEliminar.dataset.accion = 'eliminar'; //asignar acción al botón

        li.append(check, " " ,span, " ", btnEditar, " ", btnEliminar); //agregar el check y el botón al li
        contenedor.appendChild(li);
    });
}