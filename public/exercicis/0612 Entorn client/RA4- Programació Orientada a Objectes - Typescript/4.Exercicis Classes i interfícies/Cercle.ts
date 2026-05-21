import type { Perimetrable } from './Perimetrable';

class Cercle implements Perimetrable {
  radi: number;

  constructor(radi: number) {
    this.radi = radi;
  }

  perimetre(): number {
    return 2 * Math.PI * this.radi; 
  }
}

export { Cercle };