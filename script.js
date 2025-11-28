function procesar() {
    const c = parseFloat(document.getElementById("celsius").value);

    if (isNaN(c)) {
        document.getElementById("resultado").innerHTML = "Ingrese un número válido.";
        return;
    }

    // Conversión a Fahrenheit
    const f = (c * 9/5) + 32;

    // Determinar estado del agua según la gráfica
    let estado = "";

    if (c > 100) {
        estado = "GAS";
    } else if (c === 100) {
        estado = "CONDENSACIÓN";
    } else if (c < 100 && c > 0) {
        estado = "LÍQUIDO";
    } else if (c === 0) {
        estado = "SOLIDIFICACIÓN";
    } else if (c < 0) {
        estado = "SÓLIDO";
    }

    document.getElementById("resultado").innerHTML =
        `Temperatura en Fahrenheit: <b>${f.toFixed(2)} °F</b><br>
         Estado del agua: <b>${estado}</b>`;
}
