export function min(values: number[]): number {
    return Math.min(...values);
}

export function max(values: number[]): number {
    return Math.max(...values);
}

export function decompose(val: number): number[] {
    const factors: number[] = [];
    let divisor = 2;

    while (val >= 2) {
        if (val % divisor === 0) {
            factors.push(divisor);
            val = val / divisor;
        } else {
            divisor++;
        }
    }
    return factors;
}