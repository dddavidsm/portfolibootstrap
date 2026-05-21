"use strict";
function getWindowSize() {
    return {
        width: document.documentElement.clientWidth,
        height: document.documentElement.clientHeight
    };
}
document.addEventListener('click', (event) => {
    const { width, height } = getWindowSize();
    const mitadX = width / 2;
    const mitadY = height / 2;
    const x = event.clientX;
    const y = event.clientY;
    let zona = '';
    if (x < mitadX && y < mitadY) {
        zona = 'esquerra superior';
    }
    else if (x >= mitadX && y < mitadY) {
        zona = 'dreta superior';
    }
    else if (x < mitadX && y >= mitadY) {
        zona = 'esquerra inferior';
    }
    else {
        zona = 'dreta inferior';
    }
    const infoDiv = document.getElementById('info');
    infoDiv.innerHTML = `<h1>Zona</h1><p>Has clicat a: ${zona}</p>`;
});
