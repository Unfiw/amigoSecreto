let amigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (!nombre) {
        alert('Por favor, ingresa un nombre válido');
        return;
    }

    amigos.push(nombre);
    actualizarListaAmigos();
    
    document.getElementById('btnSortear').disabled = false;
    
    input.value = '';
    input.focus();
}

function actualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    amigos.forEach(amigo => {
        const item = document.createElement('li');
        item.textContent = amigo;
        item.classList.add('list-item');
        lista.appendChild(item);
    });
}

function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    if (amigos.length === 0) {
        resultado.innerHTML = '<li class="error">¡Agrega amigos primero!</li>';
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    resultado.innerHTML = '';
    const resultadoItem = document.createElement('li');
    resultadoItem.textContent = amigoSecreto;
    resultadoItem.classList.add('result-item');
    resultado.appendChild(resultadoItem);
}