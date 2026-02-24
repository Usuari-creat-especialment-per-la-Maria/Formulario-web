

const formulario = document.getElementById("miFormulario");


function limpiarErrores() {
    const errores = document.querySelectorAll(".error");
    for (let i = 0; i < errores.length; i++) {
        errores[i].textContent = "";
    }
    document.getElementById("mensajeExito").textContent = "";
}


function validarNombre() {
    const nombre = document.getElementById("nombre").value.trim();
    
    if (nombre.length < 3) {
        document.getElementById("errorNombre").textContent = 
            "El nombre debe tener al menos 3 caracteres.";
        return false;
    }
    return true;
}


function validarEmail() {
    const email = document.getElementById("email").value.trim();

    if (!email.includes("@")) {
        document.getElementById("errorEmail").textContent = 
            "El correo debe contener @.";
        return false;
    }
    return true;
}


function validarEdad() {
    const edad = document.getElementById("edad").value;

    if (edad < 18) {
        document.getElementById("errorEdad").textContent = 
            "Debes ser mayor de edad.";
        return false;
    }
    return true;
}


function validarFecha() {
    const fecha = document.getElementById("fecha").value;
    const hoy = new Date().toISOString().split("T")[0];

    if (fecha < hoy) {
        document.getElementById("errorFecha").textContent = 
            "La fecha no puede ser anterior a hoy.";
        return false;
    }
    return true;
}


function validarEntrada() {
    const entrada = document.getElementById("entrada").value;

    if (entrada === "") {
        document.getElementById("errorEntrada").textContent = 
            "Selecciona un tipo de entrada.";
        return false;
    }
    return true;
}


formulario.addEventListener("submit", function(event) {

    event.preventDefault(); // siempre lo ponemos

    limpiarErrores();

    let nombreValido = validarNombre();
    let emailValido = validarEmail();
    let edadValida = validarEdad();
    let fechaValida = validarFecha();
    let entradaValida = validarEntrada();

    if (nombreValido && emailValido && edadValida && fechaValida && entradaValida) {
        document.getElementById("mensajeExito").textContent = 
            "Formulario enviado correctamente.";
        formulario.reset();
    }

});