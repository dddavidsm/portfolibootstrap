document.addEventListener('DOMContentLoaded', () => {

document.addEventListener('mousemove', (event:MouseEvent) => { 
    const infoDiv = document.getElementById('info') as HTMLDivElement;
    const navegador = `Navegador: [${event.clientX}, ${event.clientY}]`;
    const pagina = `Pàgina: [${event.pageX}, ${event.pageY}]`;

    infoDiv.innerHTML = `<h1>${navegador} | ${pagina}</h1>`;
    infoDiv.style.backgroundColor = 'white';

});
document.addEventListener('keydown', (event: KeyboardEvent) => {
    const infoDiv = document.getElementById('info') as HTMLDivElement;
    const tecla = `Tecla pulsada: ${event.key}`;
    const codigo = `Codigo: ${event.code}`;

    infoDiv.innerHTML = `<h1>Evento de teclado</h1><p>${tecla} | ${codigo}</p>`;
    infoDiv.style.backgroundColor = '#CCE6FF';
});

document.addEventListener('mousedown', (event: MouseEvent) => {
    const infoDiv = document.getElementById('info') as HTMLDivElement;
    const boton = `Boton: ${event.button}`;
    const posicion = `Posición: [${event.clientX}, ${event.clientY}]`;

    infoDiv.innerHTML = `<h1>Click del ratón</h1><p>${boton}</p><p>${posicion}</p>`;
    infoDiv.style.backgroundColor = '#FFFFCC';


});

});
