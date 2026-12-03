// EJERCICIO 1 - 2 PUNTOS
// Bucles: for, while y do...while
// Escribe tu código debajo de cada "Tu código aquí" y ejecuta con:
//   node ejercicio1-bucles.js

// 1. Bucle for
console.log("Ejercicio 1: Bucle for");
// Escribe una función llamada 'imprimirPares' que use un bucle for para imprimir
// todos los números pares del 2 al 20.

function imprimirPares(){
    for(let i = 2; i <= 20; i +=2){
        console.log(i);
    }
}


// Llamada a la función y ejemplo de salida
imprimirPares();
// Salida esperada:
// 2
// 4
// 6
// 8
// 10
// 12
// 14
// 16
// 18
// 20


// 2. Bucle for (suma)
console.log("\nEjercicio 2: Bucle for (suma)");
// Escribe una función llamada 'sumarPares' que use un bucle for para sumar
// todos los números pares desde 1 hasta n, donde n es un parámetro de la función.

function sumarPares(n){
    let sum = 0;
    for(let i = 2; i < n; i+=2){
        sum += i;
    }
    console.log(sum);
}


// Ejemplo de llamada y salida
sumarPares(6);  // 12 (2 + 4 + 6)
sumarPares(10); // 30 (2 + 4 + 6 + 8 + 10)


// 3. Bucle while
console.log("\nEjercicio 3: Bucle while");
// Escribe una función llamada 'contarImpares' que use un bucle while para imprimir
// los números impares desde x hasta 1, donde x es un parámetro de la función.

function contarImpares(x){
    let i = x;
    if (i % 2 === 0){
        i --;
    }
    while (i > 1){
        console.log(i);
        i -= 2;
    }
    
}


// Ejemplo de llamada y salida
contarImpares(7);
// 7
// 5
// 3
// 1
contarImpares(10);
// 9
// 7
// 5
// 3
// 1


// 4. Bucle do-while
console.log("\nEjercicio 4: Bucle do-while");
// Escribe una función llamada 'intentosAleatorios' que genere un número aleatorio
// del 1 al 10 y permita al usuario intentar adivinarlo usando un array de intentos
// hasta que acierte o se terminen los intentos.
// (Para probarlo, puedes poner el número secreto fijo en 4.)

function intentosAleatorios(intentos){
    const numeroSecreto = 4;
    let i = 0;
    let acertado = false;
    do{
        const intento = intentos[i];
        console.log(`Intento: ${intento}`);
        if (intento === numeroSecreto) {
            console.log("¡Adivinaste!");
            acertado = true ;
        }
        i++
    } while (!acertado && i < intentos.length);
}


// Ejemplo de llamada y salida
const intentosPrueba = [2, 5, 4, 7];
intentosAleatorios(intentosPrueba);
// Salida esperada:
// Intento: 2
// Intento: 5
// Intento: 4
// ¡Adivinaste!


// 5. Bucle for (array)
console.log("\nEjercicio 5: Bucle for (array)");
// Escribe una función llamada 'contarNegativos' que use un bucle for para contar
// cuántos números negativos hay en un array.

function contarNegativos(array){
    let contador = 0;
    for(let i = 0; i < array.length; i++){
        if (array[i] < 0){
            contador++;
        }
    }
    console.log(contador);
}


// Ejemplo de llamada y salida
contarNegativos([3, -1, -7, 4, -2]); // 3
contarNegativos([0, 5, 2]);           // 0


// 6. Bucle while (multiplicación)
console.log("\nEjercicio 6: Bucle while (multiplicación)");
// Escribe una función llamada 'multiplicarSecuencia' que multiplique todos los
// números desde 1 hasta n usando un bucle while.

function multiplicarSecuencia(n){
    let numero = n ;
    let i = 1;
    while (i < n){
        numero *= i;
        i++;
    }
    console.log(numero);
}


// Ejemplo de llamada y salida
multiplicarSecuencia(4);  // 24 (1*2*3*4)
multiplicarSecuencia(5);  // 120 (1*2*3*4*5)