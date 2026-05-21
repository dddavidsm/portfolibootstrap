//Quan es faci clic sobre el primer enllaç, s’oculti la seva secció relacionada.
//Quan es torni a fer clic sobre el mateix enllaç, es torni a mostrar aquesta secció de continguts.
//Completa la resta d’enllaços de la pàgina perquè el seu comportament sigui idèntic al del primer enllaç.
//Quan una secció s’oculti, ha de canviar el missatge de l’enllaç associat (pista: propietat innerHTML).


window.addEventListener('DOMContentLoaded', () => {
    // Obtenir tots els enllaços
    const enlace1 = document.getElementById('enlace_1') as HTMLAnchorElement;
    const enlace2 = document.getElementById('enlace_2') as HTMLAnchorElement;
    const enlace3 = document.getElementById('enlace_3') as HTMLAnchorElement;

    // Funció per mostrar/ocultar continguts
    function toggleContenido(enlaceId: string) {
        const enlace = document.getElementById(enlaceId) as HTMLAnchorElement;
        const numero = enlaceId.split('_')[1];
        const contenido = document.getElementById(`contenidos_${numero}`) as HTMLParagraphElement;

        if (contenido.style.display === 'none') {
            contenido.style.display = 'block';
            enlace.innerHTML = 'Ocultar contenidos';
        } else {
            contenido.style.display = 'none';
            enlace.innerHTML = 'Mostrar contenidos';
        }
    }

    // Afegir event listeners
    enlace1?.addEventListener('click', (e) => {
        e.preventDefault();
        toggleContenido('enlace_1');
    });

    enlace2?.addEventListener('click', (e) => {
        e.preventDefault();
        toggleContenido('enlace_2');
    });

    enlace3?.addEventListener('click', (e) => {
        e.preventDefault();
        toggleContenido('enlace_3');
    });
});
