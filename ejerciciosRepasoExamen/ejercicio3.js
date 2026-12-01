// EJERCICIO 3 - 1,25 PUNTOS
// Tema 2.2: Bucles (for, for...of, for...in, while, do...while, break, continue, forEach)

// 1. Bucle for
console.log("Ejercicio 1: Bucle for");
// Escribe una función llamada 'imprimirDel1Al10' que use un bucle for para
// imprimir los números del 1 al 10.

function imprimirDel1Al10(n){
    for(let i = 1; i <= 10; i++){
        console.log(i);
    }
}

imprimirDel1Al10();
// Debería imprimir: 1 2 3 4 5 6 7 8 9 10 (uno por línea)


// 2. Bucle for hacia atrás
console.log("\nEjercicio 2: Bucle for hacia atrás");
// Escribe una función llamada 'cuentaAtras' que use un bucle for para
// imprimir los números desde n hasta 1.

function cuentaAtras(n){
    for(let i = n ; i >= 1; i--){
        console.log(i);
    }
}

cuentaAtras(5);
// Debería imprimir: 5 4 3 2 1


// 3. Bucle for (suma)
console.log("\nEjercicio 3: Bucle for (suma)");
// Escribe una función llamada 'sumarHasta' que use un bucle for para sumar
// los números del 1 al n y devuelva el resultado.

function sumarHasta(n){
    let suma = 0;
    for(let i = 1; i <= n; i++){
        suma += i; 
    }
    return suma;
}

console.log(sumarHasta(5));  // Debería mostrar: 15
console.log(sumarHasta(10)); // Debería mostrar: 55


// 4. Bucle for con array (contador)
console.log("\nEjercicio 4: Bucle for con array");
// Escribe una función llamada 'contarAprobados' que use un bucle for clásico
// (con índice) para contar cuántas notas del array son 5 o más.

function contarAprobados(){
    
}

console.log(contarAprobados([4, 6, 8, 3, 5])); // Debería mostrar: 3
console.log(contarAprobados([1, 2]));          // Debería mostrar: 0


// 5. for...of con un texto
console.log("\nEjercicio 5: for...of");
// Escribe una función llamada 'contarLetra' que tome un texto y una letra, y
// devuelva cuántas veces aparece esa letra. Recorre el texto con for...of.

// Tu código aquí

console.log(contarLetra("banana", "a"));     // Debería mostrar: 3
console.log(contarLetra("Hola mundo", "o")); // Debería mostrar: 2


// 6. for...in con un objeto
console.log("\nEjercicio 6: for...in");
// Escribe una función llamada 'sumarGastos' que tome un objeto donde cada
// clave es un concepto y cada valor un gasto, y devuelva la suma de todos.
// Recorre el objeto con for...in.

// Tu código aquí

console.log(sumarGastos({ luz: 50, agua: 30, internet: 40 })); // Debería mostrar: 120
console.log(sumarGastos({}));                                  // Debería mostrar: 0


// 7. Bucle while
console.log("\nEjercicio 7: Bucle while");
// Escribe una función llamada 'diasHastaAhorrar' que tome una cantidad
// objetivo ('objetivo'). Empiezas con 0 € y cada día ahorras 15 €.
// Usa un bucle while para devolver cuántos días necesitas para llegar al
// objetivo (o superarlo).

// Tu código aquí

console.log(diasHastaAhorrar(60)); // Debería mostrar: 4
console.log(diasHastaAhorrar(50)); // Debería mostrar: 4
console.log(diasHastaAhorrar(0));  // Debería mostrar: 0


// 8. Bucle do...while (simulando intentos)
console.log("\nEjercicio 8: Bucle do...while");
// Escribe una función llamada 'adivinarNumero' que tome un array de intentos.
// El número secreto es 7. Con un bucle do...while, muestra cada intento con
// el texto "Intento: <número>" hasta acertar o hasta que se acaben los intentos.
// Si acierta, muestra "¡Correcto!".

// Tu código aquí

adivinarNumero([3, 9, 7, 2]);
// Debería mostrar:
// Intento: 3
// Intento: 9
// Intento: 7
// ¡Correcto!


// 9. break y continue
console.log("\nEjercicio 9: break y continue");
// Escribe una función llamada 'sumarHastaNegativo' que recorra un array de
// números con for...of y:
// - se salte los ceros (continue)
// - pare en cuanto encuentre un número negativo (break)
// Devuelve la suma de los números que haya sumado.

// Tu código aquí

console.log(sumarHastaNegativo([3, 0, 5, -2, 10])); // Debería mostrar: 8
console.log(sumarHastaNegativo([1, 2, 3]));          // Debería mostrar: 6


// 10. forEach
console.log("\nEjercicio 10: forEach");
// Escribe una función llamada 'mostrarConIndice' que use forEach para
// imprimir cada palabra de un array con su posición, con el formato:
// "<índice>: <PALABRA EN MAYÚSCULAS>"

// Tu código aquí

mostrarConIndice(["sol", "mar", "luna"]);
// Debería mostrar:
// 0: SOL
// 1: MAR
// 2: LUNA