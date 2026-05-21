// Implementa una funció genèrica on retorna si existeix un valor concret dins d’un array de qualsevol tipus.

function existeixEnArray<T>(array: T[], valor: T): boolean {
    return array.includes(valor);
}
// Proves de la funció genèrica
const arrayNumerics = [1, 2, 3, 4, 5];
const valorNumeric = 3;
console.log(`El valor ${valorNumeric} existeix en l'array:`, existeixEnArray(arrayNumerics, valorNumeric));