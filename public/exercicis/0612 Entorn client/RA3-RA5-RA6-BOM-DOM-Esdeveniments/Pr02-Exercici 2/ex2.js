"use strict";
document.addEventListener('DOMContentLoaded', () => {
    const link = document.getElementById('enlace');
    link === null || link === void 0 ? void 0 : link.addEventListener('click', muestra);
    function muestra() {
        const adicional = document.getElementById('adicional');
        if (adicional instanceof HTMLSpanElement) {
            adicional.classList.remove('oculto');
            adicional.classList.add('visible');
            if (link) {
                link.style.display = 'none';
            }
        }
    }
});
