//1.- Escribe un programa de una sola línea que haga que aparezca en la pantalla un alert que diga “un mensaje”.
/* alert("hola a todos") */
//2.- Escribe un programa de una sola línea que escriba en la pantalla un texto que diga «Hello World» (document.write).
/* document.write("hola mundo") */
//3.- Escribe un programa de una sola línea que escriba en la pantalla el resultado de sumar 3 + 5.
/* console.log(3 + 5); */
//4.- Escribe un programa de dos líneas que pida el nombre del usuario con un prompt y escriba un texto que diga «Hola nombreUsuario»
/* let nombre = prompt("Hola escribe tu nombre de usuario") */
//5.- Escribe un programa de tres líneas que pida un número, pida otro número y escriba el resultado de sumar estos dos números.
/* let num1 = parseInt(prompt("Ingresa el primer número"));
let num2 = parseInt(prompt("Ingresa el segundo número"));
document.write("La suma es: ", num1 + num2); */
//6- Escribe un programa que pida dos números y escriba en la pantalla cual es el mayor.
/* let num1 = +prompt("escribe un número")
let num2 = +prompt("escribe otro número")

if (num1 > num2) {
  document.write("El número mayor es:", num1);
} else if (num2 > num1) {
  document.write("El número mayor es:", num2);
} else {
  document.write("Ambos números son iguales");
} */
//7.- Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.
/* let num1 = +prompt("escribe el número")
let num2 = +prompt("escribe el segundo número")
let num3 = +prompt("escribe el tercer número")

if ( num1 > num2 && num1 > num3){
    document.write("el numero mayor es: ", num1);
} else if (num2 > num1 && num2 > num3){
    document.write("el numero mayor es: ", num2);
} else if (num3 > num1 && num3 > num2){
    document.write("el numero mayor es: ", num3);
} else {
    document.write("los tres numero son iguales");
}
 */
//8.- Escribe un programa que pida un número y diga si es divisible por 2
/* let num1 = +prompt("escribe un número")

if (num1 % 2 === 0){
    document.write(num1 + " es divisible por 2")
} else{
    document.write(num1 + " no es divisible por 2")
} */
//9.- Escribe un programa que pida una frase y escriba las vocales que aparecen
/* let frase = prompt("Escribe una frase").toLowerCase();
let vocales = "";

for (let i = 0; i < frase.length; i++) {
  let letra = frase.charAt(i);
  if ("aeiou".includes(letra) && !vocales.includes(letra)) {
    vocales += letra;
  }
}

document.write("Las vocales que aparecen son: " + vocales);
 */
//10.- Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o 7 (sólo hay que comprobar si lo es por uno de los cuatro)
/* let numero = +prompt("Ingrese un número:");

if (numero % 2 === 0) {
  document.write("El número es divisible por 2");
} else if(numero % 3 === 0){
  document.write("El número es divisible por 3");
} else if(numero % 5 === 0){
  document.write("El número es divisible por 5");
} else if(numero % 7 === 0){
  document.write("El número es divisible por 7");
} else{
  document.write("El número no es divisible por 2, 3, 5 ni 7");
} */
//11.- Añadir al ejercicio anterior que nos diga por cuál de los cuatro es divisible (hay que decir todos por los que es divisible)
/* let numero = +prompt("Ingrese un número:").trim();

if (numero % 2 === 0) {
  document.write("El número es divisible por 2, ");
} if(numero % 3 === 0){
  document.write("El número es divisible por 3, ");
} if(numero % 5 === 0){
  document.write("El número es divisible por 5, ");
} if(numero % 7 === 0){
  document.write("El número es divisible por 7 ");
} else{
  document.write("El número no es divisible por 2, 3, 5 ni 7");
}
 */
