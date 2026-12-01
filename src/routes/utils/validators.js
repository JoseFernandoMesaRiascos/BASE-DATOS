export function validarEmail(email) {
    if (!email) {
        return "el email es requerido";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return "el formato del email es invalido";
    }
    return null;
}

export function validarNombre(nombre) {
    if (!nombre) {
        return "el nombre es requerido";
    }


    if (typeof nombre != "string" ) {
        return "el nombre debe de ser texto";
    } 

    if (nombre.trim().length == 0 ) {
        return "EL nombre no puede estar vacio";
    }
    
    if (nombre.trim().length <2 || nombre.trim().length >100) {
        return "el nombre debe de tener entre 2 a 100 caracteres";
    }
    return null;

    
}

export function validarEdad(edad) {
    if (edad == undefined) return null;

    if (typeof edad != "number" || isNaN(edad)) {
        return "la edad debe ser un numero";

    }

    if (edad < 0 || edad >150) {
        return "la edad debe estar entre 0 y 150";
    }
}