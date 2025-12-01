
let listaDeTareas = [];

let continuar = true;

while (continuar) {
    let nuevaTarea = prompt("Ingresa una nueva tarea:");

    if (nuevaTarea && nuevaTarea.trim() !== "") {
        listaDeTareas.push(nuevaTarea.trim());
    } else {
        alert("La tarea no puede estar vacía.");
    }

    continuar = confirm("¿Deseas agregar otra tarea?");
}

console.log("--- Lista de Tareas Pendientes ---");

listaDeTareas.forEach((tarea, index) => {
    console.log(`${index + 1}. ${tarea}`);
});
