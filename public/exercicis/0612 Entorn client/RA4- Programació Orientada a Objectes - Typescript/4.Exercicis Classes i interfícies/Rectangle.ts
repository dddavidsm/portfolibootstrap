import type { Perimetrable } from './Perimetrable';

class Rectangle implements Perimetrable {
  base: number;
  height: number;

  constructor(base: number, height: number) {
    this.base = base;
    this.height = height;
  }

  perimetre(): number {
    return 2 * (this.base + this.height);
  }
}

class Quadrat extends Rectangle {
  constructor(costat: number) {
    super(costat, costat);
  }
}

export { Rectangle, Quadrat };