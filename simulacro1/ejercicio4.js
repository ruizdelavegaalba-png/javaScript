// 1. Number (conversión)
console.log("Ejercicio 1: Number (conversión)");
// Escribe una función llamada 'sumStrings' que reciba un array de strings (values)
// y devuelva la suma de aquellos que representen un número válido, ignorando
// los demás.

function sumStrings(values) {
    let total = 0;
    for (const value of values) {
        const number = Number(value);   // "10" → 10, "abc" → NaN
        if (!Number.isNaN(number)) {    // solo sumo si es un número válido
            total += number;
        }
    }
    return total;
}

console.log(sumStrings(["10", "20", "abc", "5"])); // Debería mostrar: 35
console.log(sumStrings(["1.5", "2.5"]));           // Debería mostrar: 4
console.log(sumStrings(["x", "y"]));               // Debería mostrar: 0


// 2. Number (decimales)
console.log("\nEjercicio 2: Number (decimales)");
// Escribe una función llamada 'formatPrice' que reciba un número (amount) y
// devuelva un string con el precio con exactamente 2 decimales, un espacio y
// el símbolo €.

function formatPrice(amount) {
    return `${amount.toFixed(2)} €`;   // toFixed(2) → siempre 2 decimales (y redondea)
}

console.log(formatPrice(5));         // Debería mostrar: 5.00 €
console.log(formatPrice(1234.5678)); // Debería mostrar: 1234.57 €
console.log(formatPrice(0.1 + 0.2)); // Debería mostrar: 0.30 €


// 3. Boolean (valores falsy)
console.log("\nEjercicio 3: Boolean (valores falsy)");
// Escribe una función llamada 'getValueOrDefault' que reciba un valor (value) y
// un valor por defecto (defaultValue). Debe devolver el valor, salvo que sea
// null o undefined, en cuyo caso devolverá el valor por defecto. Ten en cuenta
// que 0 y false son valores válidos y no deben sustituirse.

function getValueOrDefault(value, defaultValue) {
    return value ?? defaultValue;   // ?? solo cambia null y undefined (no 0 ni false)
}

console.log(getValueOrDefault(0, 10));          // Debería mostrar: 0
console.log(getValueOrDefault(false, true));    // Debería mostrar: false
console.log(getValueOrDefault(null, 10));       // Debería mostrar: 10
console.log(getValueOrDefault(undefined, "x")); // Debería mostrar: x


// 4. Math (aleatorios)
console.log("\nEjercicio 4: Math (aleatorios)");
// Escribe una función llamada 'randomBetween' que reciba un mínimo (min) y un
// máximo (max) y devuelva un número entero aleatorio entre ambos, los dos
// incluidos.

function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Prueba: tiramos 1000 veces entre 3 y 6 y guardamos los resultados
const seen = new Set();
let allInRange = true;
for (let i = 0; i < 1000; i++) {
    const n = randomBetween(3, 6);
    seen.add(n);
    if (n < 3 || n > 6) {
        allInRange = false;
    }
}

console.log(allInRange);                 // Debería mostrar: true
console.log([...seen].sort().join(",")); // Debería mostrar: 3,4,5,6


// 5. Set
console.log("\nEjercicio 5: Set");
// Escribe una función llamada 'removeDuplicates' que reciba un array y devuelva
// un array nuevo sin elementos repetidos, conservando el orden de la primera
// aparición de cada uno.

function removeDuplicates(items) {
    return [...new Set(items)];   // un Set no admite repetidos; el spread lo vuelve array
}

console.log(removeDuplicates([1, 2, 2, 3, 3, 3]));   // Debería mostrar: [ 1, 2, 3 ]
console.log(removeDuplicates(["a", "b", "a", "c"])); // Debería mostrar: [ 'a', 'b', 'c' ]


// 6. Map
console.log("\nEjercicio 6: Map");
// Escribe una función llamada 'countOccurrences' que reciba un array de palabras
// (words) y devuelva un Map donde cada clave sea una palabra y su valor, las
// veces que aparece en el array.

function countOccurrences(words) {
    const counts = new Map();
    for (const word of words) {
        const current = counts.get(word) ?? 0;   // si no está, empieza en 0
        counts.set(word, current + 1);
    }
    return counts;
}

const fruitCount = countOccurrences(["pera", "manzana", "pera", "uva", "pera"]);
console.log(fruitCount.get("pera"));         // Debería mostrar: 3
console.log(fruitCount.size);                // Debería mostrar: 3
console.log(Object.fromEntries(fruitCount)); // Debería mostrar: { pera: 3, manzana: 1, uva: 1 }


// 7. Date (diferencia entre fechas)
console.log("\nEjercicio 7: Date (diferencia entre fechas)");
// Escribe una función llamada 'daysBetween' que reciba dos fechas en formato
// ISO "AAAA-MM-DD" (startDate y endDate) y devuelva cuántos días hay entre
// ellas.

function daysBetween(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const msPerDay = 1000 * 60 * 60 * 24;              // milisegundos en un día
    return Math.round((end - start) / msPerDay);       // restar fechas da milisegundos
}

console.log(daysBetween("2026-01-01", "2026-12-25")); // Debería mostrar: 358
console.log(daysBetween("2026-02-28", "2026-03-01")); // Debería mostrar: 1
console.log(daysBetween("2026-03-15", "2026-03-15")); // Debería mostrar: 0


// 8. Date (último día del mes)
console.log("\nEjercicio 8: Date (último día del mes)");
// Escribe una función llamada 'getDaysInMonth' que reciba un año (year) y un mes
// (month, de 1 a 12 como lo usamos en la vida real) y devuelva cuántos días
// tiene ese mes en ese año.

function getDaysInMonth(year, month) {
    // Truco: el "día 0" del mes siguiente es el último día de este mes.
    // Como en Date los meses van de 0 a 11, pasar 'month' tal cual ya es "el siguiente".
    return new Date(year, month, 0).getDate();
}

console.log(getDaysInMonth(2026, 2));  // Debería mostrar: 28
console.log(getDaysInMonth(2024, 2));  // Debería mostrar: 29
console.log(getDaysInMonth(2026, 4));  // Debería mostrar: 30
console.log(getDaysInMonth(2026, 12)); // Debería mostrar: 31


// 9. Date (formatear)
console.log("\nEjercicio 9: Date (formatear)");
// Escribe una función llamada 'formatDate' que reciba un objeto Date y devuelva
// la fecha en formato "DD/MM/AAAA", con el día y el mes siempre con dos cifras.

function formatDate(date) {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");   // +1: los meses van de 0 a 11
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

console.log(formatDate(new Date(2026, 2, 5)));   // Debería mostrar: 05/03/2026
console.log(formatDate(new Date(2026, 11, 25))); // Debería mostrar: 25/12/2026