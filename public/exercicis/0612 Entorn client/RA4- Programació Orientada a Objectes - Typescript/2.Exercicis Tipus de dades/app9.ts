// Implementa un funció genèrica que accepta una array de qualsevol tipus i ordena’l de menor a mayor (fes servir l’algoritme d’ordenació de bombolla).

function bubbleSort<T>(arr: T[]): T[] {
    const n = arr.length;
    let swapped: boolean;

    do {
        swapped = false;
        for (let i = 0; i < n - 1; i++) {
            // Compara elements adjacents
            if (arr[i] > arr[i + 1]) {
                // Intercanvia'ls si estan en l'ordre incorrecte
                const temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;
                swapped = true;
            }
        }
    } while (swapped);

    return arr;
}

// Proves de la funció genèrica
const numeros = [5, 2, 8, 1, 9, 4];
console.log("Array original de números:", numeros);
console.log("Array ordenat de números:", bubbleSort([...numeros])); // Utilitzem spread per no modificar l'original

const strings = ["banana", "apple", "cherry", "date"];
console.log("Array original de strings:", strings);
console.log("Array ordenat de strings:", bubbleSort([...strings]));