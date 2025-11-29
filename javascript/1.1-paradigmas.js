 //Paradigmas de Programación 
 
 const libros = [
  { id: 1, titulo: "Clean Code", categoria: "Programacion", anio: 2008, prestado: false },
  { id: 2, titulo: "Design Patterns", categoria: "Programacion", anio: 1994, prestado: true },
  { id: 3, titulo: "Refactoring", categoria: "Programacion", anio: 1999, prestado: false },
  { id: 4, titulo: "Calculus", categoria: "Matematicas", anio: 2010, prestado: false }
];
// Implementación 1: Paradigma IMPERATIVO
function filtrarLibrosImperativo(libros, categoria) {
  let result = [];
  for (let i = 0; i < libros.length; i++) {
    const libro = libros[i];
    if (libro.prestado === false && libro.categoria === categoria) {  
      result.push(libro);  
    }
  }

  for (let i = 0; i < result.length - 1; i++) {
    for (let j = 0; j < result.length - i - 1; j++) {
      if (result[j].anio > result[j + 1].anio) {
        let temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      } 
    }
  }
  
  return result;
}

// Implementación 2: Paradigma DECLARATIVO
function filtrarLibrosDeclarativo(libros, categoria) {
  return libros
    .filter(libro => !libro.prestado && libro.categoria === categoria)
    .sort((a, b) => a.año - b.año);
}


// PRUEBAS
console.log("IMPERATIVO");
const Imperativo = filtrarLibrosImperativo(libros, "Programacion");
console.log(Imperativo);

console.log("DECLARATIVO");
const Declarativo = filtrarLibrosDeclarativo(libros, "Programacion");
console.log(Declarativo);