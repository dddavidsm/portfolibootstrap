// Asignamos el lunes a 1.
// Los siguientes se autoincrementan: Martes=2, Miércoles=3...
enum Semana {
    Lunes = 1,
    Martes,
    Miércoles,
    Jueves,
    Viernes,
    Sábado,
    Domingo
}

function printNumSemanaDia(dia: Semana): void {
    console.log(`El dia seleccionat és el número: ${dia}`);
}

// Crides a la funció
printNumSemanaDia(Semana.Lunes);    // 1
console.log ('-------------------');
printNumSemanaDia(Semana.Miércoles); // 3
printNumSemanaDia(Semana.Domingo);    // 7
