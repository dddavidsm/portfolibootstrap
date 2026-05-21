let llistaNumeros = [10, -5, 500, 0, -23, 1, 1000];

console.log("--- Valors més grans de 0 ---");

// Iterem sobre l'array
for (let i = 0; i < llistaNumeros.length; i++) {
    let valorActual = llistaNumeros[i];
    
    // Emmagatzemem la condició en una variable booleana
    let esMajor = valorActual > 0;

    // Fem servir la variable booleana per decidir si imprimim
    if (esMajor) {
        console.log(valorActual);
    }
}