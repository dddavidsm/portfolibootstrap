// 3. Crea un type alias per a triangle amb els atributs base i alçada un altre type alias per a cercle amb l'atribut radi. Crea una funció que accepti un paràmetre de les dues formes i retorni l'àrea de la forma passada per paràmetre.

type Triangle = {
  base: number;
  alçada: number;
};

type Cercle = {
  radi: number;
};

type Forma = Triangle | Cercle;

function calcularArea(forma: Forma): number {
  if ('radi' in forma) {
    // És un cercle
    return Math.PI * forma.radi * forma.radi;
  } else {
    // És un triangle
    return (forma.base * forma.alçada) / 2;
  }
}

const triangle: Triangle = { base: 10, alçada: 5 };
const cercle: Cercle = { radi: 7 };

console.log(`Àrea del triangle: ${calcularArea(triangle)}`);
console.log(`Àrea del cercle: ${calcularArea(cercle)}`);
