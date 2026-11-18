// =====================================================================
// SIMULACRO DE EXAMEN - JAVASCRIPT (TEMAS 2.1 a 2.5 y 3.3)
// =====================================================================
// Estructura del examen (10 puntos en total):
//   ej1.js  -> Variables, datos y operadores (Tema 2.1) ........ 1 punto
//   ej2.js  -> Condicionales (Tema 2.2) ........................ 1,25 puntos
//   ej3.js  -> Bucles (Tema 2.2) ............................... 1,25 puntos
//   ej4.js  -> Funciones (Tema 2.3) ............................ 1,25 puntos
//   ej5.js  -> Strings (Tema 2.4) .............................. 1,25 puntos
//   ej6.js  -> Arrays (Tema 2.5) ............................... 1,5 puntos
//   ej7.html-> DOM (Tema 3.3) .................................. 1,5 puntos
//   ej8.js  -> Retos de lógica (estilo ejercicio 4 y 5) ........ 1 punto
//
// Escribe cada función justo ENCIMA de sus console.log.
// Ejecuta el archivo con:  node ej1.js
// =====================================================================


// EJERCICIO 1 - 1 PUNTO
// Tema 2.1: Variables, datos y operadores

// 1. Plantillas literales
console.log("Ejercicio 1: Plantillas literales");
// Escribe una función llamada 'presentarse' que tome dos parámetros,
// 'nombre' y 'ciudad' (strings), y devuelva el texto:
// "Hola, soy <nombre> y vivo en <ciudad>."
// Utiliza una plantilla literal (backticks).

function presentarse(nombre, ciudad){
    return `Hola, soy ${nombre} y vivo en ${ciudad}.`;
}

console.log(presentarse("Lucía", "Sevilla")); // Debería mostrar: 'Hola, soy Lucía y vivo en Sevilla.'


// 2. Operadores aritméticos y const
console.log("\nEjercicio 2: Operadores aritméticos y const");
// Escribe una función llamada 'calcularEdad' que tome 'anioNacimiento' y
// 'anioActual' (numbers), guarde la edad en una constante 'edad' y la devuelva.
function calcularEdad(anioNacimiento, anioActual){
    const edad = anioActual - anioNacimiento; 
    return edad;
}

console.log(calcularEdad(2005, 2026)); // Debería mostrar: 21
console.log(calcularEdad(2010, 2026)); // Debería mostrar: 16


// 3. División entera y módulo
console.log("\nEjercicio 3: División entera y módulo");
// Escribe una función llamada 'repartirPizza' que tome 'porciones' y
// 'personas' (numbers), y devuelva un objeto con dos propiedades:
// 'porPersona' (porciones enteras para cada persona, con Math.floor) y
// 'sobran' (porciones que sobran, con el operador %).

function repartirPizza(porciones, personas){
    let porPersona = Math.floor(porciones / personas);
    let sobran = porciones % personas;
    return {porPersona : porPersona, sobran: sobran};
}

console.log(repartirPizza(17, 5)); // Debería mostrar: { porPersona: 3, sobran: 2 }
console.log(repartirPizza(12, 4)); // Debería mostrar: { porPersona: 3, sobran: 0 }


// 4. Comparación que devuelve un booleano
console.log("\nEjercicio 4: Comparación que devuelve un booleano");
// Escribe una función llamada 'esMultiplo' que tome dos números 'a' y 'b' y
// devuelva true si 'a' es múltiplo de 'b' (el resto de dividir a entre b es 0).
// No uses if: la comparación ya devuelve true o false.

function esMultiplo(a, b){
    return a % b === 0; 
}

console.log(esMultiplo(10, 5)); // Debería mostrar: true
console.log(esMultiplo(10, 3)); // Debería mostrar: false


// 5. Minutos a horas
console.log("\nEjercicio 5: Minutos a horas");
// Escribe una función llamada 'convertirHoras' que tome 'totalMinutos' (number)
// y devuelva un objeto con 'horas' (horas completas) y 'minutos' (los que sobran).

function convertirHoras(totalMinutos){
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    return {horas : horas, minutos: minutos};
}

console.log(convertirHoras(135)); // Debería mostrar: { horas: 2, minutos: 15 }
console.log(convertirHoras(60));  // Debería mostrar: { horas: 1, minutos: 0 }


// 6. Operadores de asignación
console.log("\nEjercicio 6: Operadores de asignación");
// Escribe una función llamada 'acumularPuntos' que tome 'puntos' (number) y,
// usando SOLO operadores de asignación (+=, *=, -=) sobre una variable 'let total':
// 1. Empiece con total = 100
// 2. Le sume los puntos recibidos
// 3. Lo multiplique por 2
// 4. Le reste 50
// 5. Devuelva total

function acumularPuntos(puntos){
    let total = 100;
    total += puntos;
    total *= 2;
    total -= 50;
    return total;
}

console.log(acumularPuntos(25)); // Debería mostrar: 200
console.log(acumularPuntos(0));  // Debería mostrar: 150


// 7. Precedencia de operadores
console.log("\nEjercicio 7: Precedencia de operadores");
// Escribe una función llamada 'notaFinal' que tome 'examen' y 'practica' y
// devuelva la nota final con esta fórmula: (examen * 7 + practica * 3) / 10
// Usa paréntesis para que el resultado sea correcto.

function notaFinal(examen, practica){
    return (examen * 7 + practica * 3 )/10
}

console.log(notaFinal(8, 6)); // Debería mostrar: 7.4
console.log(notaFinal(5, 5)); // Debería mostrar: 5


// 8. typeof
console.log("\nEjercicio 8: typeof");
// Escribe una función llamada 'tipoDe' que tome un valor cualquiera y devuelva
// el texto "Tipo: <tipo>" usando el operador typeof.

function tipoDe(valor){
    return `Tipo: ${typeof valor}`;
}

console.log(tipoDe(3));      // Debería mostrar: 'Tipo: number'
console.log(tipoDe("hola")); // Debería mostrar: 'Tipo: string'
console.log(tipoDe(true));   // Debería mostrar: 'Tipo: boolean'
console.log(tipoDe(null));   // Debería mostrar: 'Tipo: object'  (¡ojo, trampa clásica!)


// 9. null frente a undefined
console.log("\nEjercicio 9: null frente a undefined");
// Escribe una función llamada 'comprobarValor' que tome un 'valor' y devuelva:
// - 'Sin definir' si es undefined
// - 'Vacío' si es null
// - 'Valor: <valor>' en cualquier otro caso
// Compara siempre con ===.

function comprobarValor(valor) {
    if (valor === undefined) {
        return 'Sin definir';
    } else if (valor === null) {
        return 'Vacío';
    } else {
        return `Valor: ${valor}`;
    }
}

console.log(comprobarValor(undefined)); // Debería mostrar: 'Sin definir'
console.log(comprobarValor(null));      // Debería mostrar: 'Vacío'
console.log(comprobarValor(42));        // Debería mostrar: 'Valor: 42'


// 10. Objetos
console.log("\nEjercicio 10: Objetos");
// Escribe una función llamada 'crearAlumno' que tome 'nombre' (string) y
// 'nota' (number) y devuelva un objeto con esas dos propiedades más una
// tercera, 'aprobado', que sea true si la nota es 5 o más.

function crearAlumno(nombre, nota){
    const  aprobado = nota >= 5;
    return {nombre : nombre , nota : nota , aprobado}
}
console.log(crearAlumno("Ana", 7)); // Debería mostrar: { nombre: 'Ana', nota: 7, aprobado: true }
console.log(crearAlumno("Leo", 3)); // Debería mostrar: { nombre: 'Leo', nota: 3, aprobado: false }