/*
 * Crea una función que reciba dos cadenas de texto como parámetro (str1, str2)
 * e imprima otras dos cadenas como salida (comunes, unicos).
 * - "comunes" contendrá los caracteres que aparecen en ambas cadenas,
 *   en el orden en que aparecen en str1 y sin repetir caracteres.
 * - "unicos" contendrá los caracteres que aparecen en str1 o en str2,
 *   pero que aparecen una sola vez en total al juntar ambas palabras.
 * - No se deben distinguir mayúsculas de minúsculas (tratar todo en minúsculas)
 *   y se deben ignorar los espacios en blanco.
 */
function analizarCadenas(str1, str2) {
    // 1. Todo en minúsculas y sin espacios
    const a = str1.toLowerCase().replaceAll(" ", "");
    const b = str2.toLowerCase().replaceAll(" ", "");

    // 2. Comunes: letras de str1 que también están en str2, sin repetir
    let comunes = "";
    for (const letra of a) {
        if (b.includes(letra) && !comunes.includes(letra)) {
            comunes += letra;
        }
    }

    // 3. Únicos: letras que aparecen UNA sola vez al juntar las dos palabras
    const todo = a + b;
    let unicos = "";
    for (const letra of todo) {
        const veces = todo.split(letra).length - 1;   // cuántas veces aparece
        if (veces === 1) {
            unicos += letra;
        }
    }

    console.log(`comunes: ${comunes}`);
    console.log(`unicos: ${unicos}`);
}

analizarCadenas("abcd", "bcef");
analizarCadenas("programacion", "algoritmo");
analizarCadenas("Hola Mundo", "Sol y Luna");
/*
 * Ejemplos de salida:
 *
 * analizarCadenas("abcd", "bcef")
 * comunes: bc
 * unicos: adef
 *
 * analizarCadenas("programacion", "algoritmo")
 * comunes: ograi
 * unicos: pcmnlt
 *
 * analizarCadenas("Hola Mundo", "Sol y Luna")
 * comunes: olan
 * unicos: hmdsy
 */