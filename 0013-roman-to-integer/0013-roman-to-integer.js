/**
 * @param {string} s
 * @return {number}
 */
 var romanToInt = function (s) {
    const romanos = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000
    };

    let total = 0
    let texto = s.trim().toUpperCase(); // Lo convertimos a "XIV"

    // Recorremos el texto desde la posición 0 hasta el final
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i];        // Extrae la letra actual ("X", luego "I", luego "V")
        let siguienteValor = romanos[texto[i + 1]]
        let valor = romanos[letra];  // Usa esa letra como llave para sacar el número
        if (letra in romanos) {
            if (valor < siguienteValor) { //compara con el siguiente 
                total -= valor
            } else {
                total += valor

            }
        }

    }
    return total
}