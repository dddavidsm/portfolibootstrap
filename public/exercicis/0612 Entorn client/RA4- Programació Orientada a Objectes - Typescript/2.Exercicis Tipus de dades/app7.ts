// Implementa una funció genèrica on retorna el nom del tipus de la dada passada per paràmetre.

function getTypeName<T>(value: T): string {
    return typeof value;
}