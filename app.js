let numeroSecreto;
let intentos = 0;
let lista_numero_sorteado = [];

function asignarTextoElemento(elemento, texto) {
    document.querySelector(elemento).innerHTML = texto;
}

function reproducirSonido(tipo) {
    let audio;
    if (tipo === 'acierto') {
        audio = document.getElementById('sonidoAcierto');
    } else if (tipo === 'error') {
        audio = document.getElementById('sonidoError');
    }
    if (audio) audio.play();
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (isNaN(numeroDeUsuario) || numeroDeUsuario < 1 || numeroDeUsuario > 10) {
        asignarTextoElemento('p', 'Ingresa un número del 1 al 10.');
        reproducirSonido('error');
        return;
    }

    if (numeroSecreto === null) {
        asignarTextoElemento('p', 'Ya no hay más números disponibles.');
        return;
    }

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste el número en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        reproducirSonido('acierto');
    } else {
        asignarTextoElemento('p', numeroDeUsuario > numeroSecreto ? 'El número secreto es menor.' : ' El número secreto es mayor.');
        intentos++;
        limpiarCaja();
        reproducirSonido('error');
    }
}

function limpiarCaja() {
    document.getElementById('valorUsuario').value = '';
}

function generarNumeroSecreto() {
    if (lista_numero_sorteado.length >= 10) {
        return null;
    }

    let numero_generado = Math.floor(Math.random() * 10) + 1;

    if (lista_numero_sorteado.includes(numero_generado)) {
        return generarNumeroSecreto();
    } else {
        lista_numero_sorteado.push(numero_generado);
        actualizarHistorial();
        return numero_generado;
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', 'Indica un número del 1 al 10');
    
    numeroSecreto = generarNumeroSecreto();

    if (numeroSecreto === null) {
        asignarTextoElemento('p', 'Se han agotado todos los números posibles. Usa "Reiniciar Todo" para comenzar de nuevo.');
        document.getElementById('reiniciar').removeAttribute('disabled');
        return;
    }

    intentos = 1;
    limpiarCaja();
    console.log("Número secreto:", numeroSecreto);
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

function reiniciarTotal() {
    lista_numero_sorteado = [];
    actualizarHistorial();
    reiniciarJuego();
}

function actualizarHistorial() {
    document.getElementById('historial').innerHTML = ` Números sorteados: ${lista_numero_sorteado.join(', ')}`;
}

window.onload = condicionesIniciales;
