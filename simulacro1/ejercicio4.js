// 1. Number (conversión)
console.log("Ejercicio 1: Number (conversión)");
// Escribe una función llamada 'sumStrings' que reciba un array de strings (values)
// y devuelva la suma de aquellos que representen un número válido, ignorando
// los demás.

// Escribe tu código aquí

console.log(sumStrings(["10", "20", "abc", "5"])); // Debería mostrar: 35
console.log(sumStrings(["1.5", "2.5"]));           // Debería mostrar: 4
console.log(sumStrings(["x", "y"]));               // Debería mostrar: 0


// 2. Number (decimales)
console.log("\nEjercicio 2: Number (decimales)");
// Escribe una función llamada 'formatPrice' que reciba un número (amount) y
// devuelva un string con el precio con exactamente 2 decimales, un espacio y
// el símbolo €.

// Escribe tu código aquí

console.log(formatPrice(5));         // Debería mostrar: 5.00 €
console.log(formatPrice(1234.5678)); // Debería mostrar: 1234.57 €
console.log(formatPrice(0.1 + 0.2)); // Debería mostrar: 0.30 €


// 3. Boolean (valores falsy)
console.log("\nEjercicio 3: Boolean (valores falsy)");
// Escribe una función llamada 'getValueOrDefault' que reciba un valor (value) y
// un valor por defecto (defaultValue). Debe devolver el valor, salvo que sea
// null o undefined, en cuyo caso devolverá el valor por defecto. Ten en cuenta
// que 0 y false son valores válidos y no deben sustituirse.

// Escribe tu código aquí

console.log(getValueOrDefault(0, 10));         // Debería mostrar: 0
console.log(getValueOrDefault(false, true));   // Debería mostrar: false
console.log(getValueOrDefault(null, 10));      // Debería mostrar: 10
console.log(getValueOrDefault(undefined, "x")); // Debería mostrar: x


// 4. Math (aleatorios)
console.log("\nEjercicio 4: Math (aleatorios)");
// Escribe una función llamada 'randomBetween' que reciba un mínimo (min) y un
// máximo (max) y devuelva un número entero aleatorio entre ambos, los dos
// incluidos.

// Escribe tu código aquí

console.log(allInRange);                 // Debería mostrar: true
console.log([...seen].sort().join(",")); // Debería mostrar: 3,4,5,6


// 5. Set
console.log("\nEjercicio 5: Set");
// Escribe una función llamada 'removeDuplicates' que reciba un array y devuelva
// un array nuevo sin elementos repetidos, conservando el orden de la primera
// aparición de cada uno.

// Escribe tu código aquí

console.log(removeDuplicates([1, 2, 2, 3, 3, 3]));  // Debería mostrar: [ 1, 2, 3 ]
console.log(removeDuplicates(["a", "b", "a", "c"])); // Debería mostrar: [ 'a', 'b', 'c' ]


// 6. Map
console.log("\nEjercicio 6: Map");
// Escribe una función llamada 'countOccurrences' que reciba un array de palabras
// (words) y devuelva un Map donde cada clave sea una palabra y su valor, las
// veces que aparece en el array.

// Escribe tu código aquí

const fruitCount = countOccurrences(["pera", "manzana", "pera", "uva", "pera"]);
console.log(fruitCount.get("pera"));            // Debería mostrar: 3
console.log(fruitCount.size);                   // Debería mostrar: 3
console.log(Object.fromEntries(fruitCount));    // Debería mostrar: { pera: 3, manzana: 1, uva: 1 }


// 7. Date (diferencia entre fechas)
console.log("\nEjercicio 7: Date (diferencia entre fechas)");
// Escribe una función llamada 'daysBetween' que reciba dos fechas en formato
// ISO "AAAA-MM-DD" (startDate y endDate) y devuelva cuántos días hay entre
// ellas.

// Escribe tu código aquí

console.log(daysBetween("2026-01-01", "2026-12-25")); // Debería mostrar: 358
console.log(daysBetween("2026-02-28", "2026-03-01")); // Debería mostrar: 1
console.log(daysBetween("2026-03-15", "2026-03-15")); // Debería mostrar: 0


// 8. Date (último día del mes)
console.log("\nEjercicio 8: Date (último día del mes)");
// Escribe una función llamada 'getDaysInMonth' que reciba un año (year) y un mes
// (month, de 1 a 12 como lo usamos en la vida real) y devuelva cuántos días
// tiene ese mes en ese año.

// Escribe tu código aquí

console.log(getDaysInMonth(2026, 2));  // Debería mostrar: 28
console.log(getDaysInMonth(2024, 2));  // Debería mostrar: 29
console.log(getDaysInMonth(2026, 4));  // Debería mostrar: 30
console.log(getDaysInMonth(2026, 12)); // Debería mostrar: 31


// 9. Date (formatear)
console.log("\nEjercicio 9: Date (formatear)");
// Escribe una función llamada 'formatDate' que reciba un objeto Date y devuelva
// la fecha en formato "DD/MM/AAAA", con el día y el mes siempre con dos cifras.

// Escribe tu código aquí

console.log(formatDate(new Date(2026, 2, 5)));   // Debería mostrar: 05/03/2026
console.log(formatDate(new Date(2026, 11, 25))); // Debería mostrar: 25/12/2026