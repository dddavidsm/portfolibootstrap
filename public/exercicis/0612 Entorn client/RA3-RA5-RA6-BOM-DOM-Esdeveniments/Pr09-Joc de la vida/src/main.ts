import './style.css'

const filas: number = 20;
const cols: number = 20;
let matriz: number[][] = [];

for (let f = 0; f < filas; f++) {
    matriz[f] = new Array(cols).fill(0);
}

const contenedor = document.querySelector<HTMLDivElement>('#tablero')!;

function dibujarTablero(): void {
    contenedor.innerHTML = "";
    for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
            const div = document.createElement('div');
            div.classList.add('celula');
            div.id = `f${f}c${c}`;
            if (matriz[f][c] === 1) div.classList.add('viva');
            
            div.addEventListener('click', () => {
                matriz[f][c] = matriz[f][c] === 0 ? 1 : 0;
                div.classList.toggle('viva');
            });
            
            contenedor.appendChild(div);
        }
    }
}

function contarVecinos(f: number, c: number): number {
    let vivos = 0;
    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            if (i === 0 && j === 0) continue;
            const nf = f + i;
            const nc = c + j;
            if (nf >= 0 && nf < filas && nc >= 0 && nc < cols) {
                if (matriz[nf][nc] === 1) vivos++;
            }
        }
    }
    return vivos;
}

function siguienteTurno(): void {
    const nuevaMatriz: number[][] = matriz.map(fila => [...fila]);

    for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
            const vecinos = contarVecinos(f, c);
            if (matriz[f][c] === 0 && (vecinos === 3 || vecinos === 6)) {
                nuevaMatriz[f][c] = 1; // Nace
            } else if (matriz[f][c] === 1 && (vecinos < 2 || vecinos > 3)) {
                nuevaMatriz[f][c] = 0; // Muere
            }
        }
    }
    matriz = nuevaMatriz;
    actualizarVista();
}

function actualizarVista(): void {
    for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
            const div = document.getElementById(`f${f}c${c}`);
            if (div) {
                if (matriz[f][c] === 1) div.classList.add('viva');
                else div.classList.remove('viva');
            }
        }
    }
}

document.querySelector('#btnSiguiente')?.addEventListener('click', siguienteTurno);
document.querySelector('#btnReset')?.addEventListener('click', () => location.reload());

dibujarTablero();