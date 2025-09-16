let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }

    // Validación: evitar duplicados (case-insensitive)
    const nombreNormalizado = nombre.toLowerCase();
    const existe = amigos.some(
        (amigo) => amigo.toLowerCase() === nombreNormalizado
    );

    if (existe) {
        alert(`El nombre "${nombre}" ya está en la lista.`);
        input.value = "";
        return;
    }

    amigos.push(nombre);
    input.value = ""; // limpiar input
    mostrarLista();
}

// Permitir añadir con Enter en el input
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('amigo');
    if (input) {
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                agregarAmigo();
            }
        });
    }
});

// Función para mostrar la lista de amigos en pantalla
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${amigo}`;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("La lista está vacía. Agrega al menos un nombre.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];

    document.getElementById(
        "resultado"
    ).textContent = `🎉 El amigo secreto es: ${amigoSorteado}`;
}
