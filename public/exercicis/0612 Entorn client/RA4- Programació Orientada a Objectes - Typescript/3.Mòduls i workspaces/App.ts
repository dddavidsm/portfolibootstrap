// App.ts

// Importamos las funciones usando las llaves { }
import { min, max, decompose } from "./Mathematics";
import { ToggleTheme } from "./Darker";

// Prueba mathematics
const numeros = [10, 5, 8, 20, 1];
console.log("Mínimo:", min(numeros));       // 1
console.log("Máximo:", max(numeros));       // 20
console.log("Primos de 12:", decompose(12)); // [2, 2, 3]

