// Definimos el enum Size

enum Size { 
    XS, S, M, L, XL 
}

// Función de cálculo
function getPriceFromSize(size: Size, basePrice: number): number {
    
    
    let porcentaje: number = size * 0.05;
    let incremento: number = basePrice * porcentaje;
    
    return basePrice + incremento;
}

// Pruebas
console.log("Precio base: 20€");
console.log("XS (0%):", getPriceFromSize(Size.XS, 20)); // 20
console.log("M (10%):", getPriceFromSize(Size.M, 20));  // 22
console.log("XL (20%):", getPriceFromSize(Size.XL, 20)); // 24
                    