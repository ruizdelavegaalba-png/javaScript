// 1. Último elemento
console.log("Ejercicio 1: Último elemento");
// Escribe una función llamada 'getLastElement' que reciba un array y devuelva su
// último elemento. Si el array está vacío, debe devolver undefined.

// Escribe tu código aquí

console.log(getLastElement([4, 8, 15])); // Debería mostrar: 15
console.log(getLastElement([]));         // Debería mostrar: undefined


// 2. Rotar un array
console.log("\nEjercicio 2: Rotar un array");
// Escribe una función llamada 'rotateLeft' que reciba un array y mueva su primer
// elemento al final. La función modifica el array recibido y no devuelve nada.

// Escribe tu código aquí

const numbers = [1, 2, 3, 4];
rotateLeft(numbers);
console.log(numbers); // Debería mostrar: [ 2, 3, 4, 1 ]
rotateLeft(numbers);
console.log(numbers); // Debería mostrar: [ 3, 4, 1, 2 ]


// 3. Borrar por posición
console.log("\nEjercicio 3: Borrar por posición");
// Escribe una función llamada 'removeAt' que reciba un array y una posición (index).
// Debe eliminar ese elemento del array original y devolver el elemento eliminado.

// Escribe tu código aquí

const letters = ["a", "b", "c", "d"];
console.log(removeAt(letters, 1)); // Debería mostrar: b
console.log(letters);              // Debería mostrar: [ 'a', 'c', 'd' ]


// 4. Insertar sin modificar
console.log("\nEjercicio 4: Insertar sin modificar");
// Escribe una función llamada 'insertAt' que reciba un array, una posición (index)
// y un valor (value), y devuelva un array nuevo con el valor insertado en esa
// posición. El array original no debe modificarse.

// Escribe tu código aquí

const base = [1, 2, 4];
console.log(insertAt(base, 2, 3)); // Debería mostrar: [ 1, 2, 3, 4 ]
console.log(base);                 // Debería mostrar: [ 1, 2, 4 ]


// 5. Ordenar números
console.log("\nEjercicio 5: Ordenar números");
// Escribe una función llamada 'sortNumbers' que reciba un array de números y
// devuelva un array nuevo ordenado de menor a mayor. El array original no debe
// modificarse.

// Escribe tu código aquí

const unsorted = [40, 100, 1, 5, 25, 10];
console.log(sortNumbers(unsorted)); // Debería mostrar: [ 1, 5, 10, 25, 40, 100 ]
console.log(unsorted);              // Debería mostrar: [ 40, 100, 1, 5, 25, 10 ]


// 6. Filtrar y transformar
console.log("\nEjercicio 6: Filtrar y transformar");
// Escribe una función llamada 'getEvenSquares' que reciba un array de números y
// devuelva un array nuevo con el cuadrado de cada número par.

// Escribe tu código aquí

console.log(getEvenSquares([1, 2, 3, 4, 5, 6])); // Debería mostrar: [ 4, 16, 36 ]
console.log(getEvenSquares([1, 3, 5]));          // Debería mostrar: []


// 7. Media de un array
console.log("\nEjercicio 7: Media");
// Escribe una función llamada 'calculateAverage' que reciba un array de números y
// devuelva su media. Si el array está vacío, debe devolver 0.

// Escribe tu código aquí

console.log(calculateAverage([5, 7, 9])); // Debería mostrar: 7
console.log(calculateAverage([1, 2]));    // Debería mostrar: 1.5
console.log(calculateAverage([]));        // Debería mostrar: 0


// 8. Array de objetos (productos)
console.log("\nEjercicio 8: Array de objetos");
// Escribe una función llamada 'getAffordableProducts' que reciba un array de
// productos (cada uno con 'name' y 'price') y un precio máximo (maxPrice).
// Debe devolver un array con los nombres de los productos cuyo precio no supere
// el máximo, ordenados del más barato al más caro.

const products = [
  { name: "Keyboard", price: 25 },
  { name: "Monitor", price: 150 },
  { name: "Mouse", price: 15 },
  { name: "Cable", price: 5 },
  { name: "Webcam", price: 60 }
];

// Escribe tu código aquí

console.log(getAffordableProducts(products, 60)); // Debería mostrar: [ 'Cable', 'Mouse', 'Keyboard', 'Webcam' ]
console.log(getAffordableProducts(products, 10)); // Debería mostrar: [ 'Cable' ]
console.log(getAffordableProducts(products, 1));  // Debería mostrar: []


// 9. Buscar en un array de objetos
console.log("\nEjercicio 9: Buscar en un array de objetos");
// Escribe una función llamada 'findStudent' que reciba un array de alumnos (cada
// uno con 'name' y 'grade') y un nombre (name). Debe devolver el alumno con ese
// nombre, o undefined si no existe.

const students = [
    { name: "Ana", grade: 4 },
    { name: "Luis", grade: 8 },
    { name: "Eva", grade: 9 }
];

// Escribe tu código aquí

console.log(findStudent(students, "Luis"));  // Debería mostrar: { name: 'Luis', grade: 8 }
console.log(findStudent(students, "Pablo")); // Debería mostrar: undefined


// 10. Comprobar condiciones
console.log("\nEjercicio 10: Comprobar condiciones");
// Escribe una función llamada 'allPassed' que reciba un array de alumnos (con
// 'name' y 'grade') y devuelva true si todos tienen una nota de 5 o más, y false
// en caso contrario.

// Escribe tu código aquí

console.log(allPassed(students)); // Debería mostrar: false
console.log(allPassed([{ name: "Eva", grade: 9 }, { name: "Luis", grade: 8 }])); // Debería mostrar: true