// Laboratorio FizzBuzz - Solución Completa
console.log("🚀 Iniciando FizzBuzz del 1 al 1000");

for (let i = 1; i <= 1000; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

console.log("✅ FizzBuzz completado exitosamente");
