"use strict";
// Handler para onkeypress en el HTML
function limita(maximoCaracteres, ev) {
    const elemento = document.getElementById("texto");
    const contador = document.getElementById("contador");
    if (!elemento || !contador)
        return true;
    // Obtener el evento de forma compatible (inline no pasa argumento en algunos navegadores)
    const e = ev || window.event;
    const code = e ? (e.keyCode || e.which) : null;
    // Permitir teclas especiales
    if (code !== null && [8, 46, 37, 39].includes(code)) {
        setTimeout(() => actualizarContador(maximoCaracteres), 0);
        return true;
    }
    if (elemento.value.length >= maximoCaracteres) {
        setTimeout(() => actualizarContador(maximoCaracteres), 0);
        return false;
    }
    setTimeout(() => actualizarContador(maximoCaracteres), 0);
    return true;
}
// Exponerla en el global para el onkeypress inline
window.limita = limita;
function actualizarContador(maximoCaracteres) {
    const elemento = document.getElementById("texto");
    const contador = document.getElementById("contador");
    if (!elemento || !contador)
        return;
    let restantes = maximoCaracteres - elemento.value.length;
    if (restantes < 0)
        restantes = 0;
    contador.textContent = `Quedan ${restantes} caracteres`;
}
document.addEventListener("DOMContentLoaded", function () {
    const elemento = document.getElementById("texto");
    if (elemento) {
        // Actualizar contador al cargar
        actualizarContador(100);
        // También actualizar contador en eventos input (por si se pega texto)
        elemento.addEventListener("input", function () {
            if (elemento.value.length > 100) {
                elemento.value = elemento.value.substring(0, 100);
            }
            actualizarContador(100);
        });
        elemento.addEventListener("keyup", function () {
            actualizarContador(100);
        });
    }
});
