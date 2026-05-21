"use strict";
// Completar el codi JavaScript proporcionat per a que s'afegeixin nous elements a la llista cada cop que es clica sobre el botó.
// Fer ús de les funcions DOM per a crear nous nodes i afegir-los a la llista existent. Al igual que passa en l'exercici anterior, l'acció de clicar sobre un botó forma part dels "Eventos" de JavaScript que es veuen en el següent Tema.
// En aquest exercici, sols es deu saber que al clicar sobre el botó, s'executa la funció anade().

let contador = 1;

function añade() {
    const lista = document.getElementById('lista');
    if (lista instanceof HTMLUListElement) {
        const nuevoElemento = document.createElement('li');
        nuevoElemento.textContent = `Nuevo elemento ${contador}`;
        lista.appendChild(nuevoElemento);
        contador++;
    }
}

// Hacer la función accesible globalmente para el onclick del HTML
window.anade = añade;
