function tablaMultiplicar(numero) {
    for (let multiplicador = 1; multiplicador <= 12; multiplicador++) {
        let resultado = numero * multiplicador;
        console.log(numero + " x " + multiplicador + " = " + resultado);
    }
}

tablaMultiplicar(5);
