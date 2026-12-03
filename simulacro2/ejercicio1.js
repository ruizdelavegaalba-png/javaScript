
// ---------------------------------------------------------------------
// EJERCICIO 1 - 0,75 PUNTOS - Tema 2.1: Variables y objetos
// ---------------------------------------------------------------------
console.log("Ejercicio 1: Crear un producto");
// Escribe una función llamada 'crearProducto' que reciba 'nombre', 'precio'
// y 'stock', y devuelva un objeto con:
// - nombre, precio y stock
// - 'disponible': true si el stock es mayor que 0
// - 'total': precio * stock (lo que vale todo el stock)

function crearProducto(nombre, precio, stock){
    let disponible= stock > 0 ? true : false;
    let total = precio * stock; 
    return {nombre: nombre, precio: precio, stock: stock, disponible: disponible, total: total}
}


console.log(crearProducto("Ratón", 10, 3));
// Debería mostrar: { nombre: 'Ratón', precio: 10, stock: 3, disponible: true, total: 30 }
console.log(crearProducto("Teclado", 25, 0));
// Debería mostrar: { nombre: 'Teclado', precio: 25, stock: 0, disponible: false, total: 0 }


// ---------------------------------------------------------------------
// EJERCICIO 2 - 0,75 PUNTOS - Tema 2.1: Operadores
// ---------------------------------------------------------------------
console.log("\nEjercicio 2: Convertir segundos");
// Escribe una función llamada 'convertirSegundos' que reciba un número de
// segundos y devuelva el texto "Xh Ym Zs".
// Pista: 1 hora = 3600 segundos. Usa Math.floor y el operador %.

function convertirSegundos(n) {
    const horas = Math.floor(n / 3600);
    const minutos = Math.floor((n % 3600) / 60);
    const segundos = n % 60;
    return `${horas}h, ${minutos}m, ${segundos}s`;  
}


console.log(convertirSegundos(3725)); // Debería mostrar: '1h 2m 5s'
console.log(convertirSegundos(59));   // Debería mostrar: '0h 0m 59s'


// ---------------------------------------------------------------------
// EJERCICIO 3 - 1 PUNTO - Tema 2.2: if / else if y ternario
// ---------------------------------------------------------------------
console.log("\nEjercicio 3: Precio de la entrada");
// a) Escribe una función llamada 'precioEntrada' que reciba 'edad' y
//    'esEstudiante' (true / false) y devuelva el precio:
//    - menores de 4 años: 0
//    - 65 años o más: 5
//    - menores de 18 O estudiantes: 6
//    - el resto: 9
//    ¡Cuidado con el orden de las condiciones!
//
// b) Escribe una función llamada 'puedePasar' que, usando un TERNARIO,
//    devuelva "Puede pasar" si la edad es 18 o más y "No puede pasar" si no.

function precioEntrada(edad, esEstudiante){
    if (edad < 4) {
        return 0;
    }else if( edad >= 65){
        return 5;
    }else if (edad < 18 || esEstudiante){
        return 6;
    } else  {
        return 9;
    }
}
function puedePasar(edad){
    return edad >= 18 ? "Puede pasas" : "No puede pasar";
}

console.log(precioEntrada(2, false));   // Debería mostrar: 0
console.log(precioEntrada(70, true));   // Debería mostrar: 5
console.log(precioEntrada(20, true));   // Debería mostrar: 6
console.log(precioEntrada(15, false));  // Debería mostrar: 6
console.log(precioEntrada(30, false));  // Debería mostrar: 9
console.log(puedePasar(18));            // Debería mostrar: 'Puede pasar'
console.log(puedePasar(16));            // Debería mostrar: 'No puede pasar'


// ---------------------------------------------------------------------
// EJERCICIO 4 - 0,75 PUNTOS - Tema 2.2: switch
// ---------------------------------------------------------------------
console.log("\nEjercicio 4: Tipo de archivo");
// Escribe una función llamada 'tipoArchivo' que reciba una extensión y,
// usando un switch con varios case juntos, devuelva:
// - "jpg", "png" o "gif"  → "Imagen"
// - "mp3" o "wav"         → "Audio"
// - "pdf" o "docx"        → "Documento"
// - cualquier otra        → "Desconocido"
// Debe funcionar aunque la extensión venga en mayúsculas.

function tipoArchivo(texto){
    switch (texto.toLowerCase()){
        case "jpg":
        case "png":
        case "gif":
            return "Imagen";
        case "mp3":
        case "wav":
            return "Audio";
        case "pdf":
        case "docx":
            return "Documento";
        default:
            return "Desconocido";
    }
}


console.log(tipoArchivo("png"));  // Debería mostrar: 'Imagen'
console.log(tipoArchivo("MP3"));  // Debería mostrar: 'Audio'
console.log(tipoArchivo("pdf"));  // Debería mostrar: 'Documento'
console.log(tipoArchivo("exe"));  // Debería mostrar: 'Desconocido'


// ---------------------------------------------------------------------
// EJERCICIO 5 - 1 PUNTO - Tema 2.2: Bucles for y while
// ---------------------------------------------------------------------
console.log("\nEjercicio 5: Bucles for y while");
// a) Escribe una función llamada 'analizarNumeros' que reciba un array de
//    números y, con un bucle FOR clásico (con i), devuelva un objeto con:
//    - 'pares': cuántos números pares hay (contador)
//    - 'sumaImpares': la suma de los impares (acumulador)
//
// b) Una planta mide 2 cm y crece 3 cm cada día. Escribe una función
//    llamada 'diasParaCrecer' que, con un bucle WHILE, devuelva cuántos
//    días tarda en llegar a la altura 'objetivo' (o pasarla).

function analizarNumeros(n){
    let pares = 0;
    let sumaImpares = 0;
    for (let i = 0; i < n.length; i++){
        if (n[i] % 2 === 0){
            pares++;
        }else{
            sumaImpares += n[i];
        }
    } return {pares, sumaImpares};
}

function diasParaCrecer(objetivo) {
    let altura = 2;
    let dias = 0;
    while (altura < objetivo) {
        altura += 3;
        dias++;
    }
    return dias;
}

console.log(analizarNumeros([1, 2, 3, 4, 5, 6])); // Debería mostrar: { pares: 3, sumaImpares: 9 }
console.log(analizarNumeros([7, 9]));             // Debería mostrar: { pares: 0, sumaImpares: 16 }
console.log(diasParaCrecer(14));                  // Debería mostrar: 4
console.log(diasParaCrecer(2));                   // Debería mostrar: 0


// ---------------------------------------------------------------------
// EJERCICIO 6 - 1 PUNTO - Tema 2.2: for...of y for...in
// ---------------------------------------------------------------------
console.log("\nEjercicio 6: for...of y for...in");
// a) Escribe una función llamada 'contarVocales' que cuente las vocales de
//    un texto con un bucle FOR...OF (sin distinguir mayúsculas).
//
// b) Escribe una función llamada 'productoMasCaro' que reciba un objeto
//    { producto: precio, ... } y, con un bucle FOR...IN, devuelva el NOMBRE
//    del producto más caro.

function contarVocales(texto){
    let contador = 0;
    for(const letra of texto.toLowerCase()){
        if ("aeiou".includes(letra))
            contador++;
    }return contador;
}

function productoMasCaro(precios) {
    let masCaro = null;                      // todavía no hay ganador
    for (const producto in precios) {
        // si no hay ganador o este es más caro → pasa a ser el ganador
        if (masCaro === null || precios[producto] > precios[masCaro]) {
            masCaro = producto;
        }
    }
    return masCaro;
}


console.log(contarVocales("Hola Mundo"));      // Debería mostrar: 4
console.log(contarVocales("JAVASCRIPT"));      // Debería mostrar: 3
console.log(productoMasCaro({ pan: 1.2, aceite: 8.5, leche: 0.9 })); // Debería mostrar: 'aceite'


// ---------------------------------------------------------------------
// EJERCICIO 7 - 1 PUNTO - Tema 2.3: Funciones
// ---------------------------------------------------------------------
console.log("\nEjercicio 7: Funciones");
// a) Escribe una función llamada 'aplicarDescuento' que reciba 'precio' y
//    'descuento' (en %). Si no le pasan descuento, debe ser 10 por defecto.
//
// b) Escribe una función llamada 'transformar' que reciba un array de
//    números y una función 'operacion' (callback), y devuelva un array nuevo
//    con 'operacion' aplicada a cada número. Usa map.
//
// c) Escribe una función llamada 'crearMultiplicador' que reciba un número
//    'factor' y DEVUELVA OTRA FUNCIÓN que multiplique por ese factor.

function aplicarDescuento(precio, descuento = 10) {
    return precio - (precio * descuento / 100);
}

function transformar(numeros, operacion) {
    return numeros.map(operacion);
}

function crearMultiplicador(factor) {
    return function (numero) {
        return numero * factor;
    };
}


console.log(aplicarDescuento(100));      // Debería mostrar: 90
console.log(aplicarDescuento(100, 25));  // Debería mostrar: 75
console.log(transformar([1, 2, 3], (n) => n * n));    // Debería mostrar: [ 1, 4, 9 ]
console.log(transformar([1, 2, 3], (n) => n + 100));  // Debería mostrar: [ 101, 102, 103 ]
const triple = crearMultiplicador(3);
console.log(triple(5));                  // Debería mostrar: 15


// ---------------------------------------------------------------------
// EJERCICIO 8 - 1,25 PUNTOS - Tema 2.4: Strings
// ---------------------------------------------------------------------
console.log("\nEjercicio 8: Strings");
// a) Escribe una función llamada 'formatearNombre' que reciba un nombre con
//    espacios sobrantes y mayúsculas mezcladas, y lo devuelva limpio, con
//    la primera letra de cada palabra en mayúscula y el resto en minúscula.
//    Pista: trim → split(" ") → map → join(" ")
//
// b) Escribe una función llamada 'ocultarEmail' que muestre solo las 2
//    primeras letras del email, luego "***" y luego desde la @ hasta el final.
//    Pista: indexOf("@") y slice
//
// c) Escribe una función llamada 'codigoPedido' que reciba un número y una
//    ciudad, y devuelva "<3 primeras letras de la ciudad en mayúscula>-<número
//    con ceros a la izquierda hasta 4 cifras>".
function formatearNombre(nombre) {
    return nombre
        .trim()                                  // "aLBa ruIZ"
        .split(" ")                              // ["aLBa", "ruIZ"]
        .map((palabra) =>
            palabra.charAt(0).toUpperCase() +    // "A"
            palabra.slice(1).toLowerCase()       // "lba"
        )                                        // ["Alba", "Ruiz"]
        .join(" ");                              // "Alba Ruiz"
}

function ocultarEmail(email) {
    const posArroba = email.indexOf("@");        // 9
    return email.slice(0, 2) + "***" + email.slice(posArroba);
}


function codigoPedido(numero, ciudad) {
    const letras = ciudad.slice(0, 3).toUpperCase();
    const numeroConCeros = numero.toString().padStart(4, "0");
    return `${letras}-${numeroConCeros}`;
}


console.log(formatearNombre("  aLBa ruIZ  "));          // Debería mostrar: 'Alba Ruiz'
console.log(ocultarEmail("alba.ruiz@gmail.com"));       // Debería mostrar: 'al***@gmail.com'
console.log(codigoPedido(7, "sevilla"));                // Debería mostrar: 'SEV-0007'
console.log(codigoPedido(1234, "Madrid"));              // Debería mostrar: 'MAD-1234'


// ---------------------------------------------------------------------
// EJERCICIO 9 - 1,5 PUNTOS - Tema 2.5: Arrays
// ---------------------------------------------------------------------
console.log("\nEjercicio 9: Arrays");

const productos = [
    { nombre: "Teclado", precio: 25, stock: 4 },
    { nombre: "Ratón", precio: 12, stock: 0 },
    { nombre: "Monitor", precio: 150, stock: 2 },
    { nombre: "Cascos", precio: 40, stock: 7 }
];

// a) 'nombresDisponibles': array con los NOMBRES de los productos con stock
//    mayor que 0. (filter + map)
//
// b) 'valorInventario': suma de precio * stock de todos los productos. (reduce)
//
// c) 'buscarProducto': recibe el array y un nombre, y devuelve ese producto,
//    o null si no existe. (find)
//
// d) 'revisarTienda': devuelve un objeto con:
//    - 'hayAgotados': true si ALGÚN producto tiene stock 0 (some)
//    - 'todosBaratos': true si TODOS cuestan menos de 200 (every)
//
// e) 'ordenarPorPrecio': devuelve los nombres del más barato al más caro,
//    SIN modificar el array original. (toSorted + map)

function nombresDisponibles(productos) {
    return productos
        .filter((p) => p.stock > 0)
        .map((p) => p.nombre);
}


function valorInventario(productos) {
    return productos.reduce((total, p) => total + p.precio * p.stock, 0);
}

function buscarProducto(productos, nombre) {
    return productos.find((p) => p.nombre === nombre) ?? null;
}

function revisarTienda(productos) {
    return {
        hayAgotados: productos.some((p) => p.stock === 0),
        todosBaratos: productos.every((p) => p.precio < 200)
    };
}

function ordenarPorPrecio(productos) {
    return productos
        .toSorted((a, b) => a.precio - b.precio)
        .map((p) => p.nombre);
}


console.log(nombresDisponibles(productos));
// Debería mostrar: [ 'Teclado', 'Monitor', 'Cascos' ]
console.log(valorInventario(productos));
// Debería mostrar: 680
console.log(buscarProducto(productos, "Monitor"));
// Debería mostrar: { nombre: 'Monitor', precio: 150, stock: 2 }
console.log(buscarProducto(productos, "Webcam"));
// Debería mostrar: null
console.log(revisarTienda(productos));
// Debería mostrar: { hayAgotados: true, todosBaratos: true }
console.log(ordenarPorPrecio(productos));
// Debería mostrar: [ 'Ratón', 'Teclado', 'Cascos', 'Monitor' ]
console.log(productos[0].nombre);
// Debería mostrar: 'Teclado' (el original NO cambia)


// ---------------------------------------------------------------------
// EJERCICIO 11 - Tema 2.1: Operadores y objetos
// ---------------------------------------------------------------------
console.log("Ejercicio 11: Repartir la pizza");
// Escribe una función llamada 'repartirPizza' que reciba 'porciones' y
// 'personas', y devuelva un objeto con:
// - 'porPersona': cuántas porciones enteras le tocan a cada uno (Math.floor)
// - 'sobran': cuántas porciones sobran (%)

function repartirPizza(porciones, personas){
    let porPersonas= Math.floor(porciones / personas);
    let sobran = porciones % personas;
    return {porPersona, sobran};
}


console.log(repartirPizza(10, 3)); // Debería mostrar: { porPersona: 3, sobran: 1 }
console.log(repartirPizza(8, 4));  // Debería mostrar: { porPersona: 2, sobran: 0 }


// ---------------------------------------------------------------------
// EJERCICIO 12 - Tema 2.2: if / else if
// ---------------------------------------------------------------------
console.log("\nEjercicio 12: Calificar");
// Escribe una función llamada 'calificar' que reciba una nota y devuelva:
// - "Sobresaliente" si es 9 o más
// - "Notable" si es 7 o más
// - "Aprobado" si es 5 o más
// - "Suspenso" en cualquier otro caso

function calificar(nota){
    if (nota >= 9){
        return "Sobresaliente";
    }else if (nota >= 7){
        return"Notable";
    }else if (nota >= 5){
        return "Aprobado";
    }else {
        return "Suspenso";
    }
}


console.log(calificar(9.5)); // Debería mostrar: 'Sobresaliente'
console.log(calificar(7));   // Debería mostrar: 'Notable'
console.log(calificar(5));   // Debería mostrar: 'Aprobado'
console.log(calificar(3));   // Debería mostrar: 'Suspenso'


// ---------------------------------------------------------------------
// EJERCICIO 13 - Tema 2.2: switch
// ---------------------------------------------------------------------
console.log("\nEjercicio 13: Estación del año");
// Escribe una función llamada 'estacion' que reciba el número del mes
// (1 a 12) y, con un switch agrupando case, devuelva:
// - 12, 1, 2   → "Invierno"
// - 3, 4, 5    → "Primavera"
// - 6, 7, 8    → "Verano"
// - 9, 10, 11  → "Otoño"
// - otro       → "Mes inválido"

function estacion(n){
    switch(n){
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

console.log(estacion(1));   // Debería mostrar: 'Invierno'
console.log(estacion(4));   // Debería mostrar: 'Primavera'
console.log(estacion(8));   // Debería mostrar: 'Verano'
console.log(estacion(10));  // Debería mostrar: 'Otoño'
console.log(estacion(13));  // Debería mostrar: 'Mes inválido'


// ---------------------------------------------------------------------
// EJERCICIO 14 - Tema 2.2: Bucle for + condicionales
// ---------------------------------------------------------------------
console.log("\nEjercicio 14: FizzBuzz");
// Escribe una función llamada 'fizzBuzz' que devuelva un array con los
// números del 1 a n, pero cambiando:
// - los múltiplos de 3 Y de 5 a la vez por "FizzBuzz"
// - los múltiplos de 3 por "Fizz"
// - los múltiplos de 5 por "Buzz"
// ¡Cuidado con el orden de las condiciones!

function fizzBuzz(n) {
    const resultado = [];
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            resultado.push("FizzBuzz");
        } else if ( i % 3 === 0) {
            resultado.push("Fizz");
        } else if ( i % 5 === 0) {
            resultado.push("Buzz");
        } else {
            resultado.push(i);
        }
    }
    return resultado;
}


console.log(fizzBuzz(15));
// Debería mostrar (node puede enseñarlo en varias líneas, es lo mismo):
// [ 1, 2, 'Fizz', 4, 'Buzz', 'Fizz', 7, 8, 'Fizz', 'Buzz', 11, 'Fizz', 13, 14, 'FizzBuzz' ]


// ---------------------------------------------------------------------
// EJERCICIO 15 - Tema 2.2: while, break y continue
// ---------------------------------------------------------------------
console.log("\nEjercicio 15: while, break y continue");
// a) Escribe una función llamada 'elevarPotencia' que calcule 'base'
//    elevado a 'potencia' multiplicando con un bucle WHILE (sin usar **).
//
// b) Escribe una función llamada 'sumarHastaNegativo' que sume los números
//    de un array, pero:
//    - si el número es 0, se lo salta (continue)
//    - si el número es negativo, para el bucle (break)




console.log(elevarPotencia(3, 4));                  // Debería mostrar: 81
console.log(elevarPotencia(2, 0));                  // Debería mostrar: 1
console.log(sumarHastaNegativo([3, 0, 5, -2, 10])); // Debería mostrar: 8


// ---------------------------------------------------------------------
// EJERCICIO 16 - Tema 2.3: Funciones
// ---------------------------------------------------------------------
console.log("\nEjercicio 16: Funciones");
// a) Escribe una función llamada 'darBienvenida' que reciba 'nombre' con
//    valor por defecto "invitado" y devuelva "Bienvenido, <nombre>".
//
// b) Escribe una función llamada 'marcarEnviado' que reciba un objeto
//    'pedido' y ponga su propiedad 'enviado' a true, SIN devolver nada.
//    (Los objetos se pasan por referencia: el cambio se ve fuera.)
//
// c) Escribe una función llamada 'crearSumador' que reciba un número 'base'
//    y devuelva OTRA función que sume 'base' al número que reciba.

function darBienvenida(nombre = "invitado"){
    return `Bienvenido, ${nombre}`;
}
function marcarEnviado(pedido) {
    pedido.enviado = true;
}
function crearSumador(base) {
    return function (numero) {
        return base + numero;
    };
}

console.log(darBienvenida("Alba")); // Debería mostrar: 'Bienvenido, Alba'
console.log(darBienvenida());       // Debería mostrar: 'Bienvenido, invitado'
const pedido = { id: 7, enviado: false };
marcarEnviado(pedido);
console.log(pedido);                // Debería mostrar: { id: 7, enviado: true }
const sumar10 = crearSumador(10);
console.log(sumar10(5));            // Debería mostrar: 15


// ---------------------------------------------------------------------
// EJERCICIO 17 - Tema 2.4: Strings
// ---------------------------------------------------------------------
console.log("\nEjercicio 17: Strings");
// a) 'iniciales': recibe 'nombre' y 'apellido' y devuelve sus iniciales en
//    mayúscula seguidas de punto.
//
// b) 'crearUsuario': recibe un nombre completo con espacios sobrantes y
//    devuelve un usuario sin espacios en los extremos, en minúsculas y con
//    los espacios de en medio cambiados por puntos.
//
// c) 'esPalindromo': devuelve true si el texto se lee igual al derecho y al
//    revés, ignorando espacios y mayúsculas.
//
// d) 'invertirPalabras': devuelve un objeto con 'total' (cuántas palabras)
//    e 'invertida' (la frase con las palabras en orden inverso).

function iniciales(nombre, apellido){
    return nombre.charAt(0).toUpperCase() + "." + apellido.charAt(0).toUpperCase() + ".";
}

function crearUsuario(nombre){
    return nombre.trim(" ").toLowerCase().replaceAll(" ", ".");
}

function esPalindromo(texto){
    const limpio = texto.replaceAll(" ", "").toUpperCase();   
    const alReves = limpio.split("").reverse().join(""); 
    return limpio === alReves;    
}

function invertirPalabras(texto) {
    const palabras = texto.split(" ");
    return {
        total: palabras.length,
        invertida: palabras.reverse().join(" ")
    };
}


console.log(iniciales("alba", "ruiz"));          // Debería mostrar: 'A.R.'
console.log(crearUsuario("  Alba Ruiz  "));      // Debería mostrar: 'alba.ruiz'
console.log(esPalindromo("Anita lava la tina")); // Debería mostrar: true
console.log(esPalindromo("Hola"));               // Debería mostrar: false
console.log(invertirPalabras("me gusta programar en JavaScript"));
// Debería mostrar: { total: 5, invertida: 'JavaScript en programar gusta me' }


// ---------------------------------------------------------------------
// EJERCICIO 18 - Tema 2.5: Arrays (métodos que mutan y que no)
// ---------------------------------------------------------------------
console.log("\nEjercicio 18: Arrays");
// a) 'primeroYUltimo': devuelve un array nuevo con el primer elemento y el
//    último (at(-1)).
//
// b) 'borrarElemento': si el valor está en el array, lo borra (indexOf +
//    splice) y devuelve el array. Si no está, el array no cambia.
//
// c) 'primerosTres': devuelve un array nuevo con los tres primeros, SIN
//    modificar el original (slice).

function primeroYUltimo(array) {
    return [ array[0], array.at(-1) ];
}

function borrarElemento(array, valor) {
    const posicion = array.indexOf(valor);
    if (posicion !== -1) {
        array.splice(posicion,1);
    }
    return array;
}

function primerosTres(array) {
    return array.slice(0, 3);
}

console.log(primeroYUltimo([5, 10, 15, 20]));       // Debería mostrar: [ 5, 20 ]
console.log(borrarElemento(["a", "b", "c"], "b"));  // Debería mostrar: [ 'a', 'c' ]
console.log(borrarElemento(["a", "b"], "z"));       // Debería mostrar: [ 'a', 'b' ]
const nums = [1, 2, 3, 4, 5];
console.log(primerosTres(nums));                    // Debería mostrar: [ 1, 2, 3 ]
console.log(nums);                                  // Debería mostrar: [ 1, 2, 3, 4, 5 ] (NO cambia)


// ---------------------------------------------------------------------
// EJERCICIO 19 - Tema 2.5: Arrays de objetos (filter, map, reduce...)
// ---------------------------------------------------------------------
console.log("\nEjercicio 19: Alumnos");

const alumnos = [
    { nombre: "Ana", nota: 4, edad: 19 },
    { nombre: "Luis", nota: 8, edad: 22 },
    { nombre: "Eva", nota: 9, edad: 17 },
    { nombre: "Leo", nota: 6, edad: 25 }
];

// a) 'nombresAprobados': nombres de los alumnos con nota 5 o más.
// b) 'mediaNotas': nota media (reduce con valor inicial 0, y divide).
// c) 'primerMenor': el PRIMER alumno menor de 18, o null si no hay.
// d) 'ranking': nombres de la nota más alta a la más baja, SIN modificar
//    el array original.
// e) 'contarRepeticiones': recibe un array de textos y devuelve un objeto
//    con cuántas veces aparece cada uno.

alumnos.
    filter((alumno) => alumno.nota >= 5)
    map((alumno) => alumno.nombre);

alumnos.reduce((total, alumno) => total + alumno.nota, 0)

function mediaNotas(alumnos) {
    const suma = alumnos.reduce((total, alumno) => total + alumno.nota, 0);
    return suma / alumnos.length;
}

alumnos.find((alumno) => alumno.edad > 18)

function ranking(alumnos) {
    return alumnos
        .toSorted((a, b) => b.nota - a.nota)
        .map((alumno) => alumno.nombre);
}


console.log(nombresAprobados(alumnos)); // Debería mostrar: [ 'Luis', 'Eva', 'Leo' ]
console.log(mediaNotas(alumnos));       // Debería mostrar: 6.75
console.log(primerMenor(alumnos));      // Debería mostrar: { nombre: 'Eva', nota: 9, edad: 17 }
console.log(primerMenor([{ nombre: "Pablo", nota: 5, edad: 30 }])); // Debería mostrar: null
console.log(ranking(alumnos));          // Debería mostrar: [ 'Eva', 'Luis', 'Leo', 'Ana' ]
console.log(alumnos[0].nombre);         // Debería mostrar: 'Ana' (el original NO cambia)
console.log(contarRepeticiones(["rojo", "azul", "rojo", "verde", "rojo"]));
// Debería mostrar: { rojo: 3, azul: 1, verde: 1 }