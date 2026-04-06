// Aquí guardo los contadores de tareas
let totalTareas = 0;
let tareasCompletadas = 0;

console.log("iniciada correctamente");

// Esta función me muestra u oculta el campo de otra categoría
function mostrarOtraCategoria() {
    let select = document.getElementById("selectCategoria");
    let otraCategoria = document.getElementById("otraCategoria");

    if (select.value === "otra") {
        otraCategoria.style.display = "block";
    } else {
        otraCategoria.style.display = "none";
    }    
}

// Esta función agrega una tarea nueva a la lista
function agregarTarea() {
    let input = document.getElementById("inputTarea");
    let texto = input.value.trim();
    let mensajeError = document.getElementById("mensajeError");
    
    console.log("Intentando agregar tarea: " + texto);
    
    if (texto === "") {
        mensajeError.textContent = "⚠️ Por favor escribe una tarea";
        return;
    }
    
    mensajeError.textContent = "";
    console.log("Tarea válida, agregando...");
    
    // Aquí obtengo la categoría y el emoji que eligió el usuario
    let select = document.getElementById("selectCategoria");
    let categoria = select.value;
    let emoji = "";
    
    if (categoria === "trabajo") { emoji = "⚙️"; }
    else if (categoria === "estudio") { emoji = "✏️"; }
    else if (categoria === "personal") { emoji = "🙋"; }
    else if (categoria === "urgente") { emoji = "⚠️"; }
    else {
        let otraCategoria = document.getElementById("otraCategoria");
        emoji = "🎯";
        categoria = otraCategoria.value;
    }
    
    // Actualizar contadores
    totalTareas++;
    document.getElementById("total").textContent = totalTareas;
    
    console.log("Tarea agregada. Total: " + totalTareas);

    // Crear la tarea en la lista
    let lista = document.getElementById("listaTareas");
    let li = document.createElement("li");
    li.className = "tarea";
    li.innerHTML = emoji + " " + texto + 
    ' <button onclick="marcarHecha(this)">Hecha</button>' +
    ' <button onclick="marcarUrgente(this)">Urgente</button>' +
    ' <button onclick="eliminarTarea(this)">Eliminar</button>';
    lista.appendChild(li);
    
    // Limpiar el campo
    input.value = "";
}

    // Esta función marca una tarea como hecha
    function marcarHecha(boton) {
        let tarea = boton.parentElement;
        tarea.classList.toggle("hecha");
        
        if (tarea.classList.contains("hecha")) {
            tareasCompletadas++;
        } else {
            tareasCompletadas--;
        }
        
        document.getElementById("completadas").textContent = tareasCompletadas;
        console.log("Tareas completadas: " + tareasCompletadas);
    }

    // Esta función marca una tarea como urgente
    function marcarUrgente(boton) {
        let tarea = boton.parentElement;
        tarea.classList.toggle("urgente");
        console.log("Tarea marcada como urgente");
    }

    // Esta función elimina una tarea
    function eliminarTarea(boton) {
        let ok = confirm("¿Estás seguro de que quieres eliminar esta tarea?");

        if (ok) {
            let tarea = boton.parentElement;

            // Si la tarea estaba hecha, bajamos el contador de completadas
            if (tarea.classList.contains("hecha")) {
                tareasCompletadas--;
                document.getElementById("completadas").textContent = tareasCompletadas;
            }
            
            tarea.remove();
            totalTareas--;
            document.getElementById("total").textContent = totalTareas;
            console.log("Tarea eliminada. Total: " + totalTareas);
        }
    }

    // Escucho cuando el usuario presiona Enter en el input
    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("inputTarea").addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                agregarTarea();
            }
        });
    });
