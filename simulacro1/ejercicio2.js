// 1. Longitud de un string
console.log("Ejercicio 1: Longitud");
// Escribe una función llamada 'countCharacters' que reciba un texto (text) y
// devuelva cuántos caracteres tiene.

function countCharacters(text){
    return text.length;
}

console.log(countCharacters("ABCDEFGHIJKLMNOPQRSTUVWXYZ")); // Debería mostrar: 26
console.log(countCharacters("Hola mundo"));                  // Debería mostrar: 10


// 2. Último carácter
console.log("\nEjercicio 2: Último carácter");
// Escribe una función llamada 'getLastCharacter' que reciba un texto 
// (text) y
// devuelva su último carácter.

function getLastCharacter(text){
    return text.at(-1);
}

console.log(getLastCharacter("JavaScript")); // Debería mostrar: t
console.log(getLastCharacter("Hola"));       // Debería mostrar: a


// 3. Plantillas de cadena
console.log("\nEjercicio 3: Plantillas de cadena");
// Escribe una función llamada 'buildQuote' que reciba un autor (author) y una
// frase (phrase) y devuelva el texto con este formato: la frase entre comillas
// dobles, seguida de " - " y el nombre del autor.

function buildQuote(author, phrase){
    return `"${phrase}" - ${author}`;
}

console.log(buildQuote("Marta", "Hola mundo")); // Debería mostrar: "Hola mundo" - Marta
console.log(buildQuote("Pablo", "Más vale tarde que nunca")); // Debería mostrar: "Más vale tarde que nunca" - Pablo


// 4. Mayúsculas y minúsculas (inmutabilidad)
console.log("\nEjercicio 4: Mayúsculas y minúsculas");
// Escribe una función llamada 'capitalize' que reciba una palabra (word) y devuelva
// la misma palabra con la primera letra en mayúscula y el resto en minúscula.
// Comprueba también que el texto original no se ha modificado.

function capitalize(word){
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

console.log(capitalize("jAVAsCRIPT")); // Debería mostrar: Javascript
console.log(capitalize("daw"));        // Debería mostrar: Daw

const lowerWord = "hola";
capitalize(lowerWord);
console.log(lowerWord); // Debería mostrar: hola


// 5. Rellenar hasta una longitud
console.log("\nEjercicio 5: Rellenar hasta una longitud");
// Escribe una función llamada 'formatInvoiceNumber' que reciba un número entero
// (number) y devuelva el número de factura con el prefijo "FAC-" seguido del
// número con al menos 4 cifras, rellenando con ceros por la izquierda.

function formatInvoiceNumber(number){
    return `FAC-${number.toString().padStart(4, "0")}`;
}

console.log(formatInvoiceNumber(42));    // Debería mostrar: FAC-0042
console.log(formatInvoiceNumber(7));     // Debería mostrar: FAC-0007
console.log(formatInvoiceNumber(12345)); // Debería mostrar: FAC-12345

// 6. Operador ternario
console.log("\nEjercicio 3: Operador ternario");
// Escribe una función llamada 'getParity' que reciba un número y devuelva el texto
// "Par" o "Impar". Resuélvelo en una sola línea de código dentro de la función.

function getParity(n){
    return n % 2 === 0 ? "Par" : "Impar";
}

console.log(getParity(7)); // Debería mostrar: Impar
console.log(getParity(10)); // Debería mostrar: Par

// 7. switch
console.log("\nEjercicio 5: switch");
// Escribe una función llamada 'getDayName' que reciba un número de día (day, del 1
// al 7) y devuelva su nombre ("Lunes", "Martes"... "Domingo"). Si el número no
// está entre 1 y 7, debe devolver "Día inválido".

function getDayName(day){
    switch (day){
        case 1:
            return "Lunes";
        case 2:
            return "Martes";
        case 3: 
            return "Miércoles";
        case 4: 
            return "Jueves";
        case 5:
            return "Viernes";
        case 6:
            return "Sábado";
        case 7:
            return "Domingo";
        default:
            return "Día inválido";
    }
}

console.log(getDayName(1)); // Debería mostrar: Lunes
console.log(getDayName(5)); // Debería mostrar: Viernes
console.log(getDayName(7)); // Debería mostrar: Domingo
console.log(getDayName(8)); // Debería mostrar: Día inválido


// 8. Bucle for
console.log("\nEjercicio 8: Bucle for");
// Escribe una función llamada 'getEvenNumbers' que reciba un límite (limit) y
// devuelva un array con los números pares desde 0 hasta el límite (incluido, si
// es par).

function getEvenNumbers(limit){
    const result = [];
    for (let i = 0; i <= limit; i+=2){
        result.push(i);
    }
    return result;
}

console.log(getEvenNumbers(10)); // Debería mostrar: [ 0, 2, 4, 6, 8, 10 ]
console.log(getEvenNumbers(7));  // Debería mostrar: [ 0, 2, 4, 6 ]
console.log(getEvenNumbers(0));  // Debería mostrar: [ 0 ]


// 9. Bucle while
console.log("\nEjercicio 11: Bucle while");
// Escribe una función llamada 'yearsToDouble' que reciba un capital inicial
// (amount) y un interés anual (rate, por ejemplo 0.05 para un 5 %) y devuelva
// cuántos años tardará el capital en duplicarse, con el interés aplicado cada año
// sobre el capital acumulado.

function yearsToDouble(amount, rate) {
    const target = amount * 2;      
    let current = amount;           
    let years = 0;
    while ( current < target) {
        current *= (1 + rate);      
        years++;                        
    }
    return years;
}

console.log(yearsToDouble(1000, 0.05)); // Debería mostrar: 15
console.log(yearsToDouble(100, 0.10));  // Debería mostrar: 8


// 10. forEach
console.log("\nEjercicio 15: forEach");
// Escribe una función llamada 'printWithIndex' que reciba un array y muestre por
// consola cada elemento con el formato "<posición>: <elemento>". Hazlo con el
// método forEach.

function printWithIndex(items) {
    items.forEach((elemento, posicion) => {
        console.log(`${posicion}: ${elemento}`);
    });
}

printWithIndex(["manzana", "pera", "uva"]);
// Debería mostrar:
// 0: manzana
// 1: pera
// 2: uva___
