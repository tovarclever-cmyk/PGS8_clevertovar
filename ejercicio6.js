function esPrimo(numero) {
    if (numero < 2) {
        return false;
    }
    for (let divisor = 2; divisor <= Math.sqrt(numero); divisor++) {
        if (numero % divisor === 0) {
            return false;
        }
    }
    return true;
}

const limiteMaximo = 50;

for (let numeroActual = 2; numeroActual <= limiteMaximo; numeroActual++) {
    if (esPrimo(numeroActual)) {
        console.log(numeroActual);
    }
}
// 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47