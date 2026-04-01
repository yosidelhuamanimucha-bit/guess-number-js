let numero_entero=5;
typeof numero_entero;
console.log ("El valor de numero_entero es", typeof numero_entero);
console.log (numero_entero);
let numero_decimal=10.5;
console.log (numero_decimal);
let booleano=true;
let booleano2=false;
let estamosAprendiendo=true;
console.log("El tipo de dato de estamosAprendiendo es", typeof estamosAprendiendo)

const LIMITE_INFERIOR=100;

let a=20;
let b=2;
console.log("Suma:", a + b);
console.log("Resta:", a - b);
console.log("Multiplicacion:", a * b);
console.log("Division:", a / b);
console.log("Modulo:", a % b);
console.log("Potencia:", a ** b);
let nombre="Yosidel";
console.log("Mi nombre es" +nombre);
let saludo1=" Hola "+ nombre +", tienes " + 18 + "años";
console.log(saludo1);
let anioActual=2026;
let anioNacimiento="2008";
console.log("Hola" + nombre + ",naciste proximadamente", anioNacimiento);
let edad = prompt("¿Cuántos años tienes?");
edad = Number(edad);

let clave = prompt("Crea una contraseña:");
if (clave.length >= 6) {
  alert("Contraseña válida ✅");
} else {
  alert("Contraseña muy corta ❌");
}
if (edad < 13) {
  alert("Eres un niño 🧒");
} else if (edad <= 17) {
  alert("Eres un adolescente 👦");
} else {
  alert("Eres un adulto 👨‍🦱");}
  
  let temperatura = Number(prompt("¿Qué temperatura hace hoy?"));

if (temperatura < 15) {
  alert("Hace frío, ponte abrigo 🧥");
} else if (temperatura <= 25) {
  alert("Clima templado, usa casaca ligera 🧢");
} else {
  alert("Hace calor, usa polo y gorra ☀️");
}
if (edad > 18 && temperatura < 15) {
  alert("Adulto con frío: lleva abrigo extra 🧣");
}