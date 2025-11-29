// Ejercicio 2.3: Map, Filter, Reduce Avanzado 

function recomendarLibros (libros, usuario, historialPrestamos) {
  
  // PASO 1: Filtrar por categorías favoritas del usuario
  const librosRelevantes = libros.filter(libro => 
    usuario.categoriasFavoritas.includes(libro.categoria)
  );

  // PASO 2: Agregar score a cada libro
  const librosConScore = librosRelevantes.map(libro => {
    const prestamosLibro = historialPrestamos.find(h => h.libroId === libro.id);
    const cantidadPrestamos = prestamosLibro ? prestamosLibro.cantidad : 0;
    
    const popularidad = Math.floor(cantidadPrestamos / 10);
    const recencia = libro.anio >= 2020 ? 2 : 0;
    const rating = libro.rating * 10;
    
    const scoreTotal = popularidad + recencia + rating;
    
    return {
      ...libro,
      score: scoreTotal
    };
  });

  // PASO 3: Obtener top 10
  const top10 = librosConScore
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  return top10;
};

// Ejemplo de datos
const usuario = {
  id: 1,
  categoriasFavoritas: ["Programacion", "Matematicas"]
};

const historialPrestamos = [
  { libroId: 1, cantidad: 45 },
  { libroId: 2, cantidad: 23 },
  { libroId: 3, cantidad: 12 },
  { libroId: 4, cantidad: 28 }
];

const libros = [
  { id: 1, titulo: "Functional Programming in JavaScript", autor: "Luis Atencio", categoria: "Programacion", anio: 2016, rating: 4.5 },
  { id: 2, titulo: "Clean Code", autor: "Robert Martin", categoria: "Programacion", anio: 2008, rating: 4.7 },
  { id: 3, titulo: "Calculus", autor: "James Stewart", categoria: "Matematicas", anio: 2010, rating: 4.4 },
  { id: 4, titulo: "Linear Algebra", autor: "Gilbert Strang", categoria: "Matematicas", anio: 2020, rating: 4.7 }
];

const recomendaciones = recomendarLibros(libros, usuario, historialPrestamos);

console.log("Recomendación de Libros");
console.log(`ID: ${usuario.id}`);
console.log(`Categorias favoritas: ${usuario.categoriasFavoritas.join(", ")}`);
console.log("ibros recomendados:");
recomendaciones.forEach((libro, index) => {
  console.log(`${index + 1}. ${libro.titulo} - Score: ${libro.score}`);
});