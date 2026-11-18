// 1. Los strings son inmutables (Tema 2.4 - Ejercicio 10)
console.log("Ejercicio 1: Los strings son inmutables");
// Escribe una función llamada 'getUppercase' que tome un string ('text') y
// devuelva ese texto en mayúsculas usando 'toUpperCase()'.
// Importante: toUpperCase() NO modifica el string original, devuelve uno
// nuevo; por eso hay que capturar el valor devuelto (con 'return').

function getUppercase(text){
    return text.toUpperCase();
}

console.log(getUppercase("daw")); // Debería mostrar: 'DAW'


// 2. Declaración de variables y concatenación (Tema 2.1 - Ejercicio 1)
console.log("\nEjercicio 2: Declaración de variables y concatenación");
/* Escribe una función llamada 'introduceStudent' que tome dos parámetros,
'name' (string) y 'age' (number), y devuelva el texto:
"Me llamo <name> y tengo <age> años."
 Utiliza una plantilla literal (backticks) para construir el texto. */

function introduceStudent(name, age){
    return `Me llamo ${name} y tengo ${age} años.`
}

console.log(introduceStudent("Marta", 19)); // Debería mostrar: 'Me llamo Marta y tengo 19 años.'
console.log(introduceStudent("Iván", 22));  // Debería mostrar: 'Me llamo Iván y tengo 22 años.'


// 3. Operadores aritméticos y módulo (Tema 2.1 - Ejercicio 3)
console.log("\nEjercicio 3: Operadores aritméticos y módulo");
/* Escribe una función llamada 'shareCandies' que tome dos parámetros,
'candies' (number) y 'kids' (number), y devuelva un objeto con dos
propiedades: 'perKid' (caramelos que le tocan a cada niño/a, división entera
usando Math.floor) y 'leftover' (caramelos que sobran, con el operador %). */

function shareCandies(candies, kids){
    const perkid = Math.floor(candies / kids);
    const leftover = candies % kids;
    return {perkid:perkid, leftover:leftover}
}

console.log(shareCandies(17, 5)); // Debería mostrar: { perKid: 3, leftover: 2 }
console.log(shareCandies(20, 4)); // Debería mostrar: { perKid: 5, leftover: 0 }


// 4. if - else if - else (Tema 2.2 - Ejercicio 1)
console.log("\nEjercicio 4: if - else if - else");
// Escribe una función llamada 'getTicketPrice' que tome una edad ('age')
// y devuelva el precio de la entrada al museo:
// - 0 si tiene 4 años o menos
// - 5 si tiene entre 5 y 17 años
// - 10 si tiene entre 18 y 64 años
// - 6 si tiene 65 años o más

function getTicketPrice(age){
    if (age <= 4) {
        return 0;
    } else if (age <= 17) {
        return 5;
    } else if (age <= 64) {
        return 10;
    } else {
        return 6; 
    }
}

console.log(getTicketPrice(3));  // Debería mostrar: 0
console.log(getTicketPrice(10)); // Debería mostrar: 5
console.log(getTicketPrice(30)); // Debería mostrar: 10
console.log(getTicketPrice(70)); // Debería mostrar: 6


// 5. for (Tema 2.2 - Ejercicio 3)
console.log("\nEjercicio 5: for");
// Escribe una función llamada 'sumUpTo' que tome un número entero positivo
// ('n') y devuelva la suma de todos los números desde 1 hasta 'n' (incluido).
// Utiliza un bucle 'for' y una variable 'let' para acumular el resultado.

function sumUpTo(n){
    let sum = 0;
    for (let i = 1; i <= n; i++){
        sum += i;
    }
    return sum;
}


console.log(sumUpTo(5));  // Debería mostrar: 15
console.log(sumUpTo(10)); // Debería mostrar: 55


// 6. for con arrays (Tema 2.2 - Ejercicio 4)
console.log("\nEjercicio 6: for con arrays");
// Escribe una función llamada 'findMax' que tome un array de números
// ('numbers') y devuelva el mayor de ellos. Recorre el array con un 'for'
// clásico (con índice) y NO uses Math.max.

function findMax(numbers) {
    let max = numbers[0];
    for ( let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
        return max;
    }
}

console.log(findMax([3, 9, 2, 7])); // Debería mostrar: 9
console.log(findMax([-5, -2, -9])); // Debería mostrar: -2


// 7. for...in (Tema 2.2 - Ejercicio 6)
console.log("\nEjercicio 7: for...in");
// Escribe una función llamada 'getTotalStock' que tome un objeto 'inventory'
// donde cada clave es el nombre de un producto y cada valor es su cantidad
// en stock, y devuelva la suma de todas las cantidades.
// Recorre el objeto con un 'for...in'.

function getTotalStock(inventory) {
    let total = 0;
    for (const product in inventory) {
        total += inventory[product];
    }
    return total;
}

console.log(getTotalStock({ manzanas: 10, peras: 5, uvas: 8 })); // Debería mostrar: 23
console.log(getTotalStock({})); // Debería mostrar: 0


// 8. Encadenar filter y map (Tema 2.5 - Ejercicio 7)
console.log("\nEjercicio 8: Encadenar filter y map");
// Escribe una función llamada 'getPassedNames' que tome un array de objetos
// alumno ('students', cada uno con 'name' y 'grade') y devuelva un array
// con los nombres de los alumnos con nota mayor o igual a 5.
// Encadena 'filter' y 'map'.

const getPassedNames = (students) => 
    students.filter((student) => student.grade >= 5).map((student) => student.name);

const students = [
    { name: "Ana", grade: 4 },
    { name: "Luis", grade: 8 },
    { name: "Eva", grade: 9 }
];

console.log(getPassedNames(students)); // Debería mostrar: [ 'Luis', 'Eva' ]


// 9. Acumular con reduce (Tema 2.5 - Ejercicio 8)
console.log("\nEjercicio 9: Acumular con reduce");
// Escribe una función llamada 'getCartTotal' que tome un array de objetos
// producto ('cart', cada uno con 'price' y 'quantity') y devuelva el importe
// total (suma de price * quantity de cada producto).
// Utiliza 'reduce' con valor inicial 0.

const getCartTotal = (cart) =>
    cart.reduce((total, product) => total + product.price * product.quantity, 0);

const cart = [
    { name: "Teclado", price: 25, quantity: 2 },
    { name: "Ratón", price: 15, quantity: 1 }
];

console.log(getCartTotal(cart)); // Debería mostrar: 65
console.log(getCartTotal([]));   // Debería mostrar: 0


// 10. Palíndromos (Tema 2.4 - Ejercicio 20)
console.log("\nEjercicio 10: Palíndromos");
// Escribe una función llamada 'isPalindrome' que tome un string ('text') y
// devuelva true si el texto se lee igual del derecho que del revés,
// ignorando espacios y mayúsculas/minúsculas. No hace falta tratar tildes
// ni signos de puntuación.

const isPalindrome = text => {
    const clean = text.replaceAll(" ", "").toLowerCase();
    return clean === clean.split("").reverse().join(""); 
}

console.log(isPalindrome("Anita lava la tina")); // Debería mostrar: true
console.log(isPalindrome("Atar a la rata"));     // Debería mostrar: true
console.log(isPalindrome("Hello"));              // Debería mostrar: false

// Datos que usan los ejercicios 9, 11 y 12
const people = [
    { name: "Eva", age: 30 },
    { name: "Ana", age: 16 },
    { name: "Luis", age: 20 }
];

// 1. Plantillas y toFixed
console.log("Ejercicio 1: Plantillas y toFixed");
// Escribe una función llamada 'formatPrice' que tome un precio ('price') y
// devuelva el texto "<precio> €" con el precio siempre con dos decimales.

function formatPrice(price){
    return `${price.toFixed(2)} €`
}

console.log(formatPrice(5));    // Debería mostrar: '5.00 €'
console.log(formatPrice(12.5)); // Debería mostrar: '12.50 €'


// 2. if - else if - else
console.log("\nEjercicio 2: if - else if - else");
// Escribe una función llamada 'getGrade' que tome una nota ('score', de 0 a 10)
// y devuelva:
// - 'Sobresaliente' si es 9 o más
// - 'Notable' si es 7 o más
// - 'Aprobado' si es 5 o más
// - 'Suspenso' en cualquier otro caso

function getGrade(score){
    if (score >= 9){
        return "Sobresaliente";
    } else if (score >= 7){
        return "Notable";
    }else if (scrore >= 5){
        return "Aprobado";
    }else{
        return "Suspenso"
    }
}


console.log(getGrade(9.5)); // Debería mostrar: 'Sobresaliente'
console.log(getGrade(7));   // Debería mostrar: 'Notable'
console.log(getGrade(5));   // Debería mostrar: 'Aprobado'
console.log(getGrade(3));   // Debería mostrar: 'Suspenso'


// 3. Patrón contador
console.log("\nEjercicio 3: Patrón contador");
// Escribe una función llamada 'countPositives' que tome un array de números
// ('numbers') y devuelva cuántos son positivos (mayores que 0).
// Ojo: el 0 no es positivo.

// Tu código aquí

console.log(countPositives([3, -1, 0, 8, -5])); // Debería mostrar: 2
console.log(countPositives([-2, -3]));          // Debería mostrar: 0


// 4. switch
console.log("\nEjercicio 4: switch");
// Escribe una función llamada 'getDayType' que tome un número de día
// ('day', del 1 al 7) y devuelva:
// - 'Laboral' para los días 1 a 5
// - 'Fin de semana' para los días 6 y 7
// - 'Día inválido' para cualquier otro número
// Utiliza un switch y agrupa los case.

// Tu código aquí

console.log(getDayType(3)); // Debería mostrar: 'Laboral'
console.log(getDayType(7)); // Debería mostrar: 'Fin de semana'
console.log(getDayType(9)); // Debería mostrar: 'Día inválido'


// 5. for...in
console.log("\nEjercicio 5: for...in");
// Escribe una función llamada 'sumScores' que tome un objeto 'scores' (cada
// clave es un nombre y cada valor una puntuación) y devuelva la suma de todas
// las puntuaciones. Recorre el objeto con un for...in.

// Tu código aquí

console.log(sumScores({ Ana: 7, Luis: 5, Eva: 9 })); // Debería mostrar: 21
console.log(sumScores({}));                          // Debería mostrar: 0


// 6. Buscar el primero
console.log("\nEjercicio 6: Buscar el primero");
// Escribe una función llamada 'findFirstEven' que tome un array de números
// ('numbers') y devuelva el PRIMER número par. Si no hay ninguno, devuelve null.

// Tu código aquí

console.log(findFirstEven([3, 7, 8, 10])); // Debería mostrar: 8
console.log(findFirstEven([1, 3]));        // Debería mostrar: null


// 7. Métodos de string
console.log("\nEjercicio 7: Métodos de string");
// Escribe una función llamada 'hideWord' que tome un texto ('text') y una
// palabra ('word'), y devuelva el texto con TODAS las apariciones de esa
// palabra cambiadas por "***".

// Tu código aquí

console.log(hideWord("me gusta el café, el café es bueno", "café"));
// Debería mostrar: 'me gusta el ***, el *** es bueno'


// 8. split, reverse y join
console.log("\nEjercicio 8: split, reverse y join");
// Escribe una función llamada 'reverseWords' que tome una frase ('sentence')
// y la devuelva con las palabras en orden inverso.

// Tu código aquí

console.log(reverseWords("Hola que tal")); // Debería mostrar: 'tal que Hola'


// 9. filter y map
console.log("\nEjercicio 9: filter y map");
// Escribe una función llamada 'getAdultNames' que tome un array de personas
// ('people', cada una con 'name' y 'age') y devuelva un array con los nombres
// de las que tienen 18 años o más. Encadena filter y map.

// Tu código aquí

console.log(getAdultNames(people)); // Debería mostrar: [ 'Eva', 'Luis' ]


// 10. Mutar o no mutar
console.log("\nEjercicio 10: Mutar o no mutar");
// Escribe DOS funciones:
// - 'removeLast': quita el último elemento del array recibido (MODIFICANDO el
//   original) y devuelve el array. Usa pop.
// - 'withoutLast': devuelve un NUEVO array sin el último elemento, SIN
//   modificar el original. Usa slice.

// Tu código aquí

const a = [1, 2, 3];
console.log(removeLast(a)); // Debería mostrar: [ 1, 2 ]
console.log(a);             // Debería mostrar: [ 1, 2 ] (el original SÍ cambia)

const b = [1, 2, 3];
console.log(withoutLast(b)); // Debería mostrar: [ 1, 2 ]
console.log(b);              // Debería mostrar: [ 1, 2, 3 ] (el original NO cambia)


// 11. reduce
console.log("\nEjercicio 11: reduce");
// Escribe una función llamada 'getAverageAge' que tome el array 'people' y
// devuelva la media de edad. Usa reduce con valor inicial 0 para sumar.

// Tu código aquí

console.log(getAverageAge(people)); // Debería mostrar: 22


// 12. Ordenar objetos
console.log("\nEjercicio 12: Ordenar objetos");
// Escribe una función llamada 'getNamesByAge' que tome el array 'people' y
// devuelva un array con los nombres ordenados de la persona más joven a la
// mayor. El array original no debe modificarse.

// Tu código aquí

console.log(getNamesByAge(people)); // Debería mostrar: [ 'Ana', 'Luis', 'Eva' ]
console.log(people[0].name);        // Debería mostrar: 'Eva' (el original no cambia)