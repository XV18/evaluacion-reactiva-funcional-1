 // Ejercicio 2.1: Funciones de Orden Superior - JavaScript

// REQUISITO A: Closure - Función que retorna función

const crearFiltrador = (criterio) => {
  return (libro) => {
    if (criterio.categoria && libro.categoria !== criterio.categoria) {
      return false;
    }
    
    if (criterio.anio && criterio.operador) {
      if (criterio.operador === "mayor" && libro.anio <= criterio.anio) {
        return false;
      }
    }
    
    return true;
  };
};

// REQUISITO B: Función como parámetro

const procesarPrestamos = (prestamos, estrategia) => {
  return prestamos.map(prestamo => estrategia(prestamo));
};

// PRUEBAS (solo mostrar resultados)
const libros = [
  { id: 1, titulo: "Clean Code", categoria: "Programacion", anio: 2008, prestado: false },
  { id: 2, titulo: "Design Patterns", categoria: "Programacion", anio: 1994, prestado: true },
  { id: 3, titulo: "Calculus", categoria: "Matematicas", anio: 2010, prestado: false }
];

// Probar Closure 
const filtProgramacion = crearFiltrador({ categoria: "Programacion" });
console.log("Libros de programación:", libros.filter(filtProgramacion));

const filtRecientes = crearFiltrador({ anio: 2000, operador: "mayor" });
console.log("Libros recientes:", libros.filter(filtRecientes));

//Probar función como parámetro
const prestamos = [
  { id: 1, usuarioId: 101, dias: 5 },
  { id: 2, usuarioId: 102, dias: 0 }
];

const calcularMultas = (prestamo) => {
  return { ...prestamo, multa: prestamo.dias * 0.50 };
};

const enviarRecordatorios = (prestamo) => {
  return { ...prestamo, recordatorio: prestamo.dias > 0 ? "Atrasado" : "Al día" };
};

console.log("Multas:", procesarPrestamos(prestamos, calcularMultas));
console.log("Recordatorios:", procesarPrestamos(prestamos, enviarRecordatorios));
