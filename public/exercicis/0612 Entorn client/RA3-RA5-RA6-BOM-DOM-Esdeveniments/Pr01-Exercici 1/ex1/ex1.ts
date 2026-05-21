const enllaçosTotal = document.querySelectorAll('a');
console.log(`Número d'enllaços de la pàgina: ${enllaçosTotal.length}`);

if (enllaçosTotal.length >= 2) {
    const penultimEnllac = enllaçosTotal[enllaçosTotal.length - 2] as HTMLAnchorElement;
    console.log(`Direcció del penúltim enllaç: ${penultimEnllac.href}`);
}

let comptadorPrueba = 0;
enllaçosTotal.forEach(enllac => {
    if ((enllac as HTMLAnchorElement).href === 'http://prueba/') {
        comptadorPrueba++;
    }
});
console.log(`Número d'enllaços que apunten a http://prueba: ${comptadorPrueba}`);

const paragrafs = document.querySelectorAll('p');
if (paragrafs.length >= 3) {
    const tercerParagraf = paragrafs[2];
    const enllaçosDelTercerParagraf = tercerParagraf.querySelectorAll('a');
    console.log(`Número d'enllaços del tercer pàrraf: ${enllaçosDelTercerParagraf.length}`);
}
