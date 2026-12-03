// EJERCICIO 4 - 2 PUNTOS
// Escribe tu código debajo de "Tu código aquí" y ejecuta con:
//   node ejercicio4-areas.js

/*
 * Crea una única función (importante que sólo sea una) que sea capaz
 * de calcular y retornar el área de un polígono.
 * - La función recibirá por parámetro sólo UN polígono a la vez.
 * - Los polígonos soportados serán Triángulo, Cuadrado y Rectángulo.
 * - Imprime el cálculo del área de un polígono de cada tipo.
 *
 * Cada polígono es un objeto con 'tipo' y sus medidas, por ejemplo:
 *   { tipo: "triangulo", base: 5, altura: 3 }
 *   { tipo: "cuadrado", lado: 4 }
 *   { tipo: "rectangulo", base: 6, altura: 2 }
 *
 * Fórmulas:
 *   triángulo  → (base * altura) / 2
 *   cuadrado   → lado * lado
 *   rectángulo → base * altura
 *
 * Si el tipo no es ninguno de los tres, imprime "Polígono no soportado."
 */

function calcularArea(poligono){
    let area;
    switch(poligono.tipo.toLowerCase()){
        case "triangulo":
            area = (poligono.base * poligono.altura) / 2;
            break;
        case "cuadrado":
            area = poligono.lado * poligono.lado;
            break;
        case "rectangulo":
            area = poligono.base * poligono.altura;
            break;
        default:
            console.log("Polígono no aceptado");
            return;
    }
    console.log(` Área del ${poligono.tipo}: ${area}`);
}


// Triángulo con base 5 y altura 3
calcularArea({ tipo: "triangulo", base: 5, altura: 3 });   // Imprime: Área del triangulo: 7.5

// Cuadrado con lado 4
calcularArea({ tipo: "cuadrado", lado: 4 });               // Imprime: Área del cuadrado: 16

// Rectángulo con base 6 y altura 2
calcularArea({ tipo: "rectangulo", base: 6, altura: 2 });  // Imprime: Área del rectangulo: 12

// Polígono que no existe
calcularArea({ tipo: "hexagono", lado: 3 });               // Imprime: Polígono no soportado.