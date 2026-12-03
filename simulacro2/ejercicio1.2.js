// EJERCICIO 2 - 2 PUNTOS
// Condicionales: if, if-else, if-else if, switch y ternario
// Escribe tu código debajo de cada "Tu código aquí" y ejecuta con:
//   node ejercicio2-condicionales.js

// 1. if simple
console.log("Ejercicio 1: if simple");
// Escribe una función llamada 'esMayorDeEdad' que tome una edad como parámetro
// y devuelva true si la edad es 18 o más.

function esMayorDeEdad(edad){
    if (edad >= 18){
        return true;
    } return false;
}


// Ejemplos de salida
console.log(esMayorDeEdad(20)); // true
console.log(esMayorDeEdad(16)); // false


// 2. if-else
console.log("\nEjercicio 2: if-else");
// Escribe una función llamada 'clasificarDia' que devuelva 'Fin de semana'
// si el día es 'sábado' o 'domingo', y 'Entre semana' en caso contrario.

function clasificarDia(dia){
    if (dia === "sábado" || dia === "domingo"){
        return "Fin de semana";
    }else {
        return "Entre semana";
    }
}


// Ejemplos de salida
console.log(clasificarDia('lunes'));   // 'Entre semana'
console.log(clasificarDia('domingo')); // 'Fin de semana'


// 3. if-else if
console.log("\nEjercicio 3: if-else if");
// Escribe una función llamada 'calcularSigno' que devuelva 'Negativo', 'Cero' o 'Positivo'
// dependiendo del valor numérico que recibe.

function calcularSigno(n){
    if (n < 0){
        return "Negativo";
    } else if (n === 0){
        return "Cero";
    }else{
        return "Positivo";
    }
}

// Ejemplos de salida
console.log(calcularSigno(-3)); // 'Negativo'
console.log(calcularSigno(0));  // 'Cero'
console.log(calcularSigno(7));  // 'Positivo'


// 4. switch
console.log("\nEjercicio 4: switch");
// Escribe una función llamada 'clasificarColor' que devuelva
// 'Primario' si el color es 'rojo', 'azul' o 'amarillo',
// 'Secundario' si es 'verde', 'naranja' o 'violeta',
// y 'Otro color' en cualquier otro caso.

function clasificarColor(color){
    switch(color){
        case "rojo":
        case "azul":
        case "amarillo":
            return "Primario";
        case "verde":
        case "naranja":
        case "violeta":
            return "Secundario";
        default:
            return "Otro color";
    }
}


// Ejemplos de salida
console.log(clasificarColor('rojo'));   // 'Primario'
console.log(clasificarColor('verde'));  // 'Secundario'
console.log(clasificarColor('rosa'));   // 'Otro color'


// 5. Condicional ternario
console.log("\nEjercicio 5: Condicional ternario");
// Escribe una función llamada 'esPar' que devuelva 'Par' si un número es par
// y 'Impar' si es impar, usando el operador ternario.

function esPar(n){
    return n % 2 === 0 ? "Par" : "Impar";
}


// Ejemplos de salida
console.log(esPar(4)); // 'Par'
console.log(esPar(7)); // 'Impar'


// 6. Combinación de condicionales
console.log("\nEjercicio 6: Combinación de condicionales");
// Escribe una función llamada 'puedeEntrarClub' que devuelva true si la edad es >= 18
// y tieneEntrada es true, y false en cualquier otro caso.

function puedeEntrarClub(edad, tieneEntrada){
    return edad >= 18 && tieneEntrada === true;
}


// Ejemplos de salida
console.log(puedeEntrarClub(20, true));  // true
console.log(puedeEntrarClub(17, true));  // false
console.log(puedeEntrarClub(22, false)); // false