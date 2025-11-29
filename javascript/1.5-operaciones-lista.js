// EJERCICIO 1.5: Operaciones con Listas

const libros = [
  { id: 1, titulo: "Clean Code", categoria: "Programacion", prestado: true },
  { id: 2, titulo: "Refactoring", categoria: "Programacion", prestado: false },
  { id: 3, titulo: "Calculus", categoria: "Matematicas", prestado: true },
  { id: 4, titulo: "Algebra", categoria: "Matematicas", prestado: true },
  { id: 5, titulo: "Design Patterns", categoria: "Programacion", prestado: true },
  { id: 6, titulo: "Geometry", categoria: "Matematicas", prestado: false }
];

const usuarios = [
  { id: 1, nombre: "Juan", prestamosActivos: 5 },
  { id: 2, nombre: "María", prestamosActivos: 12 },
  { id: 3, nombre: "Pedro", prestamosActivos: 3 },
  { id: 4, nombre: "Ana", prestamosActivos: 8 },
  { id: 5, nombre: "Luis", prestamosActivos: 15 },
  { id: 6, nombre: "Carmen", prestamosActivos: 7 }
];

const prestamos = [
  { id: 1, libroId: 1, activo: true },
  { id: 2, libroId: 2, activo: false },
  { id: 3, libroId: 3, activo: true },
  { id: 4, libroId: 4, activo: true },
  { id: 5, libroId: 5, activo: true },
  { id: 6, libroId: 1, activo: false },
  { id: 7, libroId: 1, activo: true },
  { id: 8, libroId: 3, activo: false }
];

 
function generarReporteCompleto(libros, prestamos, usuarios) {
  return {
    
    librosPorCategoria: libros.reduce((acumulador, libro) => {
      
      if (!acumulador[libro.categoria]) {
        acumulador[libro.categoria] = 0;
      }
      
      acumulador[libro.categoria]++;
      return acumulador;
    }, {}),
    usuariosMasActivos: usuarios
      .sort((a, b) => b.prestamosActivos - a.prestamosActivos)  
      .slice(0, 5)  
      .map(usuario => ({
        nombre: usuario.nombre,
        prestamos: usuario.prestamosActivos
      })),
    librosMasPrestados: Object.entries(
     
      prestamos.reduce((acumulador, prestamo) => {
        if (!acumulador[prestamo.libroId]) {
          acumulador[prestamo.libroId] = 0;
        }
        acumulador[prestamo.libroId]++;
        return acumulador;
      }, {})
    )
      
      .map(([libroId, cantidad]) => {
        const libro = libros.find(l => l.id === parseInt(libroId));
        return {
          libroId: parseInt(libroId),
          titulo: libro ? libro.titulo : 'Desconocido',
          cantidad: cantidad
        };
      })
   
      .sort((a, b) => b.cantidad - a.cantidad),
 
    tasaPrestamosActivos: (() => {
      const totalPrestamos = prestamos.length;
      const prestamosActivos = prestamos.filter(p => p.activo === true).length;
      const porcentaje = (prestamosActivos / totalPrestamos) * 100;
      return porcentaje.toFixed(2) + '%';
    })()
  };
}
 
const reporte = generarReporteCompleto(libros, prestamos, usuarios);

console.log("Total de libros por categoria");
Object.entries(reporte.librosPorCategoria).forEach(([categoria, cantidad]) => {
  console.log(`   ${categoria}: ${cantidad} libros`);
});

console.log("Top 5 usuarios más activos");
reporte.usuariosMasActivos.forEach((usuario, index) => {
  console.log(`   ${index + 1}. ${usuario.nombre} - ${usuario.prestamos} préstamos activos`);
});

console.log("Libros más prestados:");
reporte.librosMasPrestados.forEach((libro, index) => {
  console.log(`   ${index + 1}. ${libro.titulo} - ${libro.cantidad} veces prestado`);
});

console.log(`Tasa de préstamos activos ${reporte.tasaPrestamosActivos}`);