"use strict";
//Quan es faci clic sobre el primer enllaç, s’oculti la seva secció relacionada.
//Quan es torni a fer clic sobre el mateix enllaç, es torni a mostrar aquesta secció de continguts.
//Completa la resta d’enllaços de la pàgina perquè el seu comportament sigui idèntic al del primer enllaç.
//Quan una secció s’oculti, ha de canviar el missatge de l’enllaç associat (pista: propietat innerHTML).
window.addEventListener('DOMContentLoaded', () => {
    // Obtenir tots els enllaços
    const enlace1 = document.getElementById('enlace_1');
    const enlace2 = document.getElementById('enlace_2');
    const enlace3 = document.getElementById('enlace_3');
    // Funció per mostrar/ocultar continguts
    function toggleContenido(enlaceId) {
        const enlace = document.getElementById(enlaceId);
        const numero = enlaceId.split('_')[1];
        const contenido = document.getElementById(`contenidos_${numero}`);
        if (contenido.style.display === 'none') {
            contenido.style.display = 'block';
            enlace.innerHTML = 'Ocultar contenidos';
        }
        else {
            contenido.style.display = 'none';
            enlace.innerHTML = 'Mostrar contenidos';
        }
    }
    // Afegir event listeners
    enlace1 === null || enlace1 === void 0 ? void 0 : enlace1.addEventListener('click', (e) => {
        e.preventDefault();
        toggleContenido('enlace_1');
    });
    enlace2 === null || enlace2 === void 0 ? void 0 : enlace2.addEventListener('click', (e) => {
        e.preventDefault();
        toggleContenido('enlace_2');
    });
    enlace3 === null || enlace3 === void 0 ? void 0 : enlace3.addEventListener('click', (e) => {
        e.preventDefault();
        toggleContenido('enlace_3');
    });
});
