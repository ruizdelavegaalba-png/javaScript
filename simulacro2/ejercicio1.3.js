// EJERCICIO 3 - 2 PUNTOS
// forEach, Date, map y filter
// Escribe tu código debajo de cada "Tu código aquí" y ejecuta con:
//   node ejercicio3-forEach-map-filter.js

// Datos de ejemplo
const numeros = [1, 2, 3, 4, 5];
const palabras = ['JavaScript', 'es', 'genial'];
const personas = [
    { nombre: 'Ana', edad: 28 },
    { nombre: 'Juan', edad: 32 },
    { nombre: 'María', edad: 25 }
];

// 1. forEach
console.log("Ejercicio 1: forEach");
// Imprimir cada número al cubo usando forEach

numeros.forEach((num) => {
    console.log(num ** 3);
});


// Ejemplo de salida
// 1
// 8
// 27
// 64
// 125


// 2. forEach con índice
console.log("\nEjercicio 2: forEach con índice");
// Imprimir cada palabra en mayúscula y su índice

palabras.forEach((palabra, indice) => {
    console.log(`Índice ${indice}: ${palabra.toUpperCase()}`);
});


// Ejemplo de salida
// Índice 0: JAVASCRIPT
// Índice 1: ES
// Índice 2: GENIAL


// 3. Métodos de Date
console.log("\nEjercicio 3: Métodos de Date");
// Escribe una función llamada 'cambiarMesFecha' que cree una fecha con el día
// 15 de julio de 2025, cambie el mes a diciembre y la muestre con toString().
// ¡Ojo! En Date los meses empiezan en 0 (enero = 0, diciembre = 11).

function cambiarMesFecha(){
    const fecha = new Date(2025, 6, 15);
    fecha.setMonth(11);
    console.log(fecha.toString());
}


cambiarMesFecha();
// Ejemplo de salida
// Mon Dec 15 2025 ...


// 4. map con strings
console.log("\nEjercicio 4: map con strings");
// Crear un array nuevo llamado 'palabrasDuplicadas' con cada palabra repetida 2 veces

const palabrasDuplicadas = palabras.map((palabra) => palabra + palabra );


console.log(palabrasDuplicadas);
// Ejemplo de salida
// [ 'JavaScriptJavaScript', 'eses', 'genialgenial' ]


// 5. map con objetos
console.log("\nEjercicio 5: map con objetos");
// Crear un array nuevo llamado 'edadesIncrementadas' con la edad de cada
// persona incrementada en 1

const edadesIncrementadas = personas.map((persona) => persona.edad + 1);


console.log(edadesIncrementadas);
// Ejemplo de salida
// [ 29, 33, 26 ]


// 6. filter con números
console.log("\nEjercicio 6: filter con números");
// Crear un array nuevo llamado 'mayoresQueTres' con los números mayores que 3

const mayoresQueTres = numeros.filter((num) => num > 3);


console.log(mayoresQueTres);
// Ejemplo de salida
// [ 4, 5 ]