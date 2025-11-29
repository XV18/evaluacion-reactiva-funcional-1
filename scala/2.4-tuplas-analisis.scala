// Ejercicio 2.4: Tuplas y Análisis Funcional 

case class Prestamo(
  id: Int,
  libroId: Int,
  usuarioId: Int,
  fechaPrestamo: String,
  activo: Boolean
)

def obtenerEstadisticasUsuario(
  prestamos: List[Prestamo],
  usuarioId: Int
): (Int, Int, Double) = {
  
  val prestamosUsuario = prestamos.filter(p => p.usuarioId == usuarioId)
  
  val totalPrestamos = prestamosUsuario.length
  
  val prestamosActivos = prestamosUsuario.filter(p => p.activo).length
  
  val meses = prestamosUsuario
    .map(p => p.fechaPrestamo.substring(0, 7))
    .distinct
  
  val cantidadMeses = if (meses.isEmpty) 1 else meses.length
  val promedioLibrosPorMes = totalPrestamos.toDouble / cantidadMeses
  
  (totalPrestamos, prestamosActivos, promedioLibrosPorMes)
}

// Ejemplo
val prestamos = List(
  Prestamo(1, 101, 1, "2024-01-15", false),
  Prestamo(2, 102, 1, "2024-02-10", true),
  Prestamo(3, 103, 1, "2024-03-05", true)
)

val (total, activos, promedio) = obtenerEstadisticasUsuario(prestamos, 1)
println(s"Total: $total, Activos: $activos, Promedio: $promedio")

// Ejemplo adicional con más usuarios
val prestamosTodos = List(
  Prestamo(1, 101, 1, "2024-01-15", false),
  Prestamo(2, 102, 1, "2024-02-10", true),
  Prestamo(3, 103, 1, "2024-03-05", true),
  Prestamo(4, 201, 2, "2024-01-20", false),
  Prestamo(5, 202, 2, "2024-02-15", true)
)

println("Estadisticas por Usuario ")
for (userId <- 1 to 2) {
  val (t, a, p) = obtenerEstadisticasUsuario(prestamosTodos, userId)
  println(s"Usuario $userId - Total: $t, Activos: $a, Promedio: ${p}")
}