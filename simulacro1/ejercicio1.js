// 1. Función básica
console.log("Ejercicio 1: Función básica");
// Escribe una función llamada 'getRectangleArea' que reciba el ancho (width) y el alto
// (height) de un rectángulo y devuelva su área.
function getRectangleArea(width, height){
    return width * height;

}
console.log(getRectangleArea(5, 3));    // Debería mostrar: 15
console.log(getRectangleArea(10, 2.5)); // Debería mostrar: 25


// 2. Función flecha
console.log("\nEjercicio 2: Función flecha");
// Escribe una función flecha con return implícito llamada 'isEven' que reciba un
// número y devuelva true si es par y false si es impar.
    const isEven = ( n ) => n % 2 === 0;
console.log(isEven(4)); // Debería mostrar: true
console.log(isEven(7)); // Debería mostrar: false
console.log(isEven(0)); // Debería mostrar: true


// 3. Parámetros por defecto
console.log("\nEjercicio 3: Parámetros por defecto");
// Escribe una función llamada 'greet' que reciba un nombre (name) y devuelva el
// texto "Hola, <nombre>". Si al llamarla no se le pasa ningún nombre, debe
// saludar a "invitado".

function greet(name = "invitado") {
    return `Hola, ${name}`;
}
console.log(greet("Marta")); // Debería mostrar: Hola, Marta
console.log(greet());        // Debería mostrar: Hola, invitado


// 4. Paso de parámetros por valor
console.log("\nEjercicio 4: Paso por valor");
// Escribe una función llamada 'incrementCopy' que reciba un número, le sume 1
// dentro de la función y muestre por consola el resultado con el texto
// "Dentro de la función: <valor>".
// Después piensa: ¿por qué la variable 'x' sigue valiendo lo mismo al terminar?

function incrementCopy(n){
    n = n + 1;
    console.log(`Dentro de la función: ${n}`);
}

let x = 5;
incrementCopy(x);                       // Debería mostrar: Dentro de la función: 6
console.log("Fuera de la función:", x); // Debería mostrar: Fuera de la función: 5


// 5. Modificar un objeto recibido
console.log("\nEjercicio 5: Modificar un objeto");
// Escribe una función llamada 'birthday' que reciba un objeto persona (person) con
// las propiedades 'name' y 'age', y aumente su edad en 1 año. La función no
// devuelve nada: el cambio debe verse en el objeto original.

function birthday(person){
    person.age = person.age + 1;
}

const ana = { name: "Ana", age: 20 };
birthday(ana);
console.log(ana.age); // Debería mostrar: 21


// 6. Funciones como argumento
console.log("\nEjercicio 7: Funciones como argumento");
// Escribe una función llamada 'applyTwice' que reciba una función (fn) y un valor
// (value). Debe aplicar la función al valor y volver a aplicarla al resultado
// obtenido, devolviendo el resultado final.

function applyTwice(fn, value) {
    const primero = fn(value);   
    const segundo = fn(primero);  
    return segundo;
}

console.log(applyTwice((n) => n * 2, 3));       // Debería mostrar: 12
console.log(applyTwice((text) => text + "!", "hola")); // Debería mostrar: hola!!