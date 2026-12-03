// EJERCICIO 5 - 2 PUNTOS
// Escribe tu código debajo de "Tu código aquí" y ejecuta con:
//   node ejercicio5-guantes.js

/* En el taller de Santa, los elfos han encontrado una montaña de guantes mágicos
totalmente desordenados. Cada guante viene descrito por dos valores:

hand: indica si es un guante izquierdo (L) o derecho (R)
color: el color del guante (string)

Tu tarea es ayudarles a emparejar guantes: un par válido es un guante izquierdo
y uno derecho del mismo color.

Debes devolver una lista con los colores de todos los pares encontrados. Ten en
cuenta que puede haber varios pares del mismo color. El orden se determina por
el que se pueda hacer primero el par.
*/
/**
 * @param {{ hand: 'L' | 'R', color: string }[]} gloves
 * @returns {string[]} 
 */

function matchGloves(gloves) {
    const cajas = {};       
    const pares = [];       

    for (const guante of gloves) {          
        const color = guante.color;
        const mano = guante.hand;
        const contraria = mano === 'L' ? 'R' : 'L';

        if (!cajas[color]) {
            cajas[color] = { L: 0, R: 0 };
        }

        if (cajas[color][contraria] > 0) {
            pares.push(color);              
            cajas[color][contraria]--;      
        } else {
            cajas[color][mano]++;          
        }
    }

    return pares;   
}


const gloves = [
    { hand: 'L', color: 'red' },
    { hand: 'R', color: 'red' },
    { hand: 'R', color: 'green' },
    { hand: 'L', color: 'blue' },
    { hand: 'L', color: 'green' }
];
console.log(matchGloves(gloves));   // [ 'red', 'green' ]

const gloves2 = [
    { hand: 'L', color: 'gold' },
    { hand: 'R', color: 'gold' },
    { hand: 'L', color: 'gold' },
    { hand: 'L', color: 'gold' },
    { hand: 'R', color: 'gold' }
];
console.log(matchGloves(gloves2));  // [ 'gold', 'gold' ]

const gloves3 = [
    { hand: 'L', color: 'red' },
    { hand: 'R', color: 'green' },
    { hand: 'L', color: 'blue' }
];
console.log(matchGloves(gloves3));  // []

const gloves4 = [
    { hand: 'L', color: 'green' },
    { hand: 'L', color: 'red' },
    { hand: 'R', color: 'red' },
    { hand: 'R', color: 'green' }
];
console.log(matchGloves(gloves4));  // [ 'red', 'green' ]

// Prueba extra: un izquierdo y DOS derechos → solo hay UN par
const gloves5 = [
    { hand: 'L', color: 'red' },
    { hand: 'R', color: 'red' },
    { hand: 'R', color: 'red' }
];
console.log(matchGloves(gloves5));  // [ 'red' ]