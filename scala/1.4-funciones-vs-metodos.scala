// EJERCICIO 1.4: Funciones vs Métodos

case class Libro(id: Int, titulo: String, autor: String, categoria: String)

 
// FORMA 1: Como método de una clase  
class Biblioteca(libros: List[Libro]) {
  def buscarPorAutor(autor: String): List[Libro] = {
    libros.filter(libro => libro.autor == autor)
  }
}
 
// FORMA 2: Como función pura  
 
object FuncionesBiblioteca {
  def buscarPorAutor(libros: List[Libro], autor: String): List[Libro] = {
    libros.filter(libro => libro.autor == autor)
  }
}
 
// EJEMPLOS DE USO
val libros = List(
  Libro(1, "Clean Code", "Robert Martin", "Programacion"),
  Libro(2, "Refactoring", "Martin Fowler", "Programacion"),
  Libro(3, "The Pragmatic Programmer", "Robert Martin", "Programacion")
)

// Uso con método:
val biblioteca = new Biblioteca(libros)
val resultado1 = biblioteca.buscarPorAutor("Robert Martin")

// Uso con función:
val resultado2 = FuncionesBiblioteca.buscarPorAutor(libros, "Robert Martin")

// pruebas
println("Metodo de una clase")
resultado1.foreach(libro => println(s"  ${libro.titulo} - ${libro.autor}"))

println("FUNCIÓN PURA")
resultado2.foreach(libro => println(s"  ${libro.titulo} - ${libro.autor}"))

/*
COMENTARIOS;
 1. ¿Cuál es la diferencia conceptual?
 
 Método de una clase:
-Un método es algo que hace un objeto.
-Depende de la información que ese objeto ya tiene guardada.
-Para poder usarlo, primero necesitas crear la clase y su instancia.
-Se usa mucho cuando trabajas con orientación a objetos y quieres que cada 
-objeto tenga su propio comportamiento y memoria interna.

Función pura:
-Una función pura es totalmente independiente.
-No usa información escondida ni estados guardados; todo lo que necesita se lo pasas tú.
-No necesita que exista ningún objeto, simplemente recibe datos y devuelve un resultado.
-Es más simple, más directa y pertenece al estilo de programación funcional.

2. ¿Cuándo usar métodos vs funciones puras?

Métodos:

Los usas cuando la acción que estás haciendo tiene sentido dentro de un objeto que ya guarda información.
Cuando necesitas trabajar con estados internos.
También cuando quieres organizar tu programa basándote en objetos y sus comportamientos.

Funciones puras:

Las usas cuando no necesitas estados ni objetos.
Cuando quieres que el código sea lo más simple, reutilizable y directo posible.
Son ideales cuando quieres que una operación dependa solo de los datos que recibe.

3. ¿Qué facilita más el testing y por qué?
Función pura

Las funciones puras son más fáciles de probar porque no dependen de nada más que de los datos que se les envían.
No necesitas preparar objetos ni estados internos.
Su comportamiento es predecible y siempre da el mismo resultado con la misma entrada, lo que hace las pruebas más rápidas y claras.
   */