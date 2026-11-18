// EJERCICIO 2 - 1,25 PUNTOS
// Tema 2.2: Condicionales (if, else if, switch, ternario, && y ||)

// 1. if simple
console.log("Ejercicio 1: if simple");
// Escribe una función llamada 'esNegativo' que tome un número y devuelva
// true si es menor que 0, y false en caso contrario.

function esNegativo(numero){
    if (numero < 0) {
        return true;
    } 
    return false;
}

console.log(esNegativo(-4)); // Debería mostrar: true
console.log(esNegativo(3));  // Debería mostrar: false


// 2. if-else
console.log("\nEjercicio 2: if-else");
// Escribe una función llamada 'evaluarNota' que devuelva 'Aprobado' si la
// nota es 5 o más, y 'Suspenso' en caso contrario.

function evaluarNota(nota){
    if (nota >= 5){
        return "Aprobado";
    }else{
        return "Suspenso";
    }
}

console.log(evaluarNota(7)); // Debería mostrar: 'Aprobado'
console.log(evaluarNota(4)); // Debería mostrar: 'Suspenso'


// 3. if-else if (rangos)
console.log("\nEjercicio 3: if-else if");
// Escribe una función llamada 'calificar' que tome una nota (de 0 a 10) y devuelva:
// - 'Sobresaliente' si es 9 o más
// - 'Notable' si es 7 o más
// - 'Aprobado' si es 5 o más
// - 'Suspenso' en cualquier otro caso
// Ojo con el orden de las condiciones.

function calificar(nota){
    if (nota >= 9){
        return "Sobresaliente";
    }else if ( nota >= 7 ){
        return "Notable"
    }else if (nota >= 5){
        return "Aprobado";
    }else{
        return "Suspenso";
    }
}

console.log(calificar(9)); // Debería mostrar: 'Sobresaliente'
console.log(calificar(7)); // Debería mostrar: 'Notable'
console.log(calificar(5)); // Debería mostrar: 'Aprobado'
console.log(calificar(2)); // Debería mostrar: 'Suspenso'


// 4. if-else if (saludo)
console.log("\nEjercicio 4: if-else if (saludo)");
// Escribe una función llamada 'saludoSegunHora' que tome una hora (0 a 23) y devuelva:
// - 'Buenos días' si la hora es menor que 12
// - 'Buenas tardes' si es 12 o más y menor que 20
// - 'Buenas noches' en cualquier otro caso
function saludoSegunHora(hora){
    if (hora < 12){
        return "Buenos días";
    }else if (hora >= 12 && hora < 20){
        return "Buenas tardes";
    }else{
        return "Buenas noches";
    }
}

console.log(saludoSegunHora(9));  // Debería mostrar: 'Buenos días'
console.log(saludoSegunHora(12)); // Debería mostrar: 'Buenas tardes'
console.log(saludoSegunHora(20)); // Debería mostrar: 'Buenas noches'


// 5. switch agrupando case
console.log("\nEjercicio 5: switch");
// Escribe una función llamada 'tipoDeDia' que tome un día de la semana en texto
// ('lunes', 'martes'...) y devuelva:
// - 'Laborable' de lunes a viernes
// - 'Fin de semana' para sábado y domingo
// - 'Día no válido' en cualquier otro caso
// Utiliza un switch, agrupa los case y acepta mayúsculas (usa toLowerCase).

function tipoDeDia(dia){
    switch (dia){
        case "Lunes":
        case "Martes":
        case "Miércoles":
        case "Jueves":
        case "Viernes":
            return "Laborable";
        case "Sábado":
        case "domingo":
            return "Fin de semana";
        default: 
            return "Día no valido";
    }
}

console.log(tipoDeDia("Lunes"));   // Debería mostrar: 'Laborable'
console.log(tipoDeDia("domingo")); // Debería mostrar: 'Fin de semana'
console.log(tipoDeDia("feriado")); // Debería mostrar: 'Día no válido'


// 6. switch con números
console.log("\nEjercicio 6: switch con números");
// Escribe una función llamada 'estacion' que tome un mes (1 a 12) y devuelva:
// 'Invierno' (12, 1, 2), 'Primavera' (3, 4, 5), 'Verano' (6, 7, 8),
// 'Otoño' (9, 10, 11) o 'Mes inválido'. Utiliza un switch.

function estacion(mes){
    switch(mes){
        case 12:
        case 1:
        case 2:
            return "Invierno";
        case 3:
        case 4:
        case 5:
            return "Primavera";
        case 6:
        case 7:
        case 8:
            return "Verano";
        case 9:
        case 10:
        case 11:
            return "Otoño";
        default:
            return "Mes inválido";
    }
}

console.log(estacion(1));  // Debería mostrar: 'Invierno'
console.log(estacion(8));  // Debería mostrar: 'Verano'
console.log(estacion(14)); // Debería mostrar: 'Mes inválido'


// 7. Ternario
console.log("\nEjercicio 7: Ternario");
// Escribe una función llamada 'parOImpar' que devuelva 'Par' o 'Impar'
// usando el operador ternario.

function parOImpar(numero){
    return numero % 2 === 0 ? "Par" : "Impar";
}

console.log(parOImpar(4)); // Debería mostrar: 'Par'
console.log(parOImpar(7)); // Debería mostrar: 'Impar'


// 8. Operador && (Y)
console.log("\nEjercicio 8: Operador &&");
// Escribe una función llamada 'puedeConducir' que tome 'edad' (number) y
// 'tieneCarnet' (boolean) y devuelva true solo si tiene 18 años o más Y carnet.
function puedeConducir(edad, tieneCarnet){
    if (edad >= 18 && tieneCarnet){
        return true;
    }else {
        return false;
    }
}

console.log(puedeConducir(20, true));  // Debería mostrar: true
console.log(puedeConducir(17, true));  // Debería mostrar: false
console.log(puedeConducir(25, false)); // Debería mostrar: false


// 9. Operador || (O)
console.log("\nEjercicio 9: Operador ||");
// Escribe una función llamada 'entradaGratis' que tome una edad y devuelva
// true si es menor de 6 O tiene 65 años o más, y false en cualquier otro caso.

function entradaGratis(edad){
    if (edad < 6 || edad >= 65){
        return true;
    }return false
}

console.log(entradaGratis(4));  // Debería mostrar: true
console.log(entradaGratis(70)); // Debería mostrar: true
console.log(entradaGratis(30)); // Debería mostrar: false


// 10. Combinación de condicionales
console.log("\nEjercicio 10: Combinación de condicionales");
// Escribe una función llamada 'precioCine' que tome 'edad' (number) y
// 'esMiercoles' (boolean) y devuelva el precio de la entrada:
// - Si es miércoles, 4 € para todos
// - Si no, 5 € para menores de 12 y 8 € para el resto

function precioCine(edad, esMiercoles){
    if (esMiercoles) {
        return 4;
    } else if (edad < 12) {
        return 5;
    } else {
        return 8;
}
}

console.log(precioCine(30, true));  // Debería mostrar: 4
console.log(precioCine(10, false)); // Debería mostrar: 5
console.log(precioCine(30, false)); // Debería mostrar: 8