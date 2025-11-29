// Ejercicio 2.2: Composición de Funciones - Scala

case class Libro(
  id: Int,
  titulo: String,
  precio: Double,
  descuento: Double = 0,
  impuesto: Double = 0
)

// Define funciones de transformación  
val aplicarDescuento: Libro => Libro = libro => {
  val precioConDescuento = libro.precio * 0.85
  libro.copy(
    precio = precioConDescuento,
    descuento = libro.precio * 0.15
  )
}

val aplicarImpuesto: Libro => Libro = libro => {
  val impuestoCalculado = libro.precio * 0.12
  libro.copy(
    precio = libro.precio + impuestoCalculado,
    impuesto = impuestoCalculado
  )
}

val redondearPrecio: Libro => Libro = libro => {
  val precioRedondeado = Math.round(libro.precio * 100.0) / 100.0
  libro.copy(precio = precioRedondeado)
}

// Usa composición de funciones  
val procesarPrecioFinal = aplicarDescuento andThen aplicarImpuesto andThen redondearPrecio

// Aplica a lista de libros
val libros = List(
  Libro(1, "Clean Code", 45.99),
  Libro(2, "Refactoring", 39.99)
)

val librosConPrecioFinal = libros.map(procesarPrecioFinal)

/*
 * ¿Qué ventaja tiene la composición vs un solo método grande?
 * 
 * 1. MODULARIDAD: Cada función hace una sola cosa. Si necesito cambiar
 *    el cálculo del descuento, solo modifico aplicarDescuento.
 * 
 * 2. REUTILIZACIÓN: Puedo usar aplicarDescuento en otros contextos sin 
 *    necesitar aplicarImpuesto.
 * 
 * 3. ORDEN FLEXIBLE: Puedo cambiar el orden fácilmente con andThen.
 * 
 * ¿Cómo facilita el testing?
 * 
 * Puedo testear cada función por separado:
 * - Test aplicarDescuento: verifico que aplica 15% correctamente
 * - Test aplicarImpuesto: verifico que aplica 12% sobre precio con descuento
 * - Test redondearPrecio: verifico redondeo a 2 decimales
 * 
 * Si hay un error, sé exactamente qué función falló.
 */