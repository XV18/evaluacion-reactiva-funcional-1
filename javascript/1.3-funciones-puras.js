// EJERCICIO 1.3: Funciones Puras

function calcularDiasRetraso(fechaPrestamo, fechaDevolucion, diasPermitidos) {
  const fecInicio = new Date(fechaPrestamo);
  const fecFin = new Date(fechaDevolucion);
  
  const diferenciaMS = fecFin - fecInicio;
  const diasTranc = Math.floor(diferenciaMS / (1000 * 60 * 60 * 24));
  
  const diasRetraso = diasTranc - diasPermitidos;
  
  return diasRetraso > 0 ? diasRetraso : 0;
}

 
function calcularMulta(diasRetraso) {
  return diasRetraso * 0.50;
}

// Ejemplos de prueba:
console.log(calcularDiasRetraso("2024-01-01", "2024-01-20", 14)); // 5 días
console.log(calcularMulta(6)); // $3.00

/*
COMENTARIOOS:
1. ¿Por qué estas funciones son puras?
   - No modifican variables externas 
   - Mismo input siempre produce el mismo output
   - No produce efectos secundarios
   - No tienen dependecia de ninguna variable externa
2. ¿Qué pasaría si usaras Date.now() dentro?
   - Cada vez que se ejecute daría un resultado diferente
   - Sería impredecible y difícil de testear
   - la funcion dejaría de ser pura
3. Ventaja de funciones puras para testing:
   - Fáciles de testear 
   - Predecibles y confiables
   - Se pueden testear aisladamente
*/
