const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function validateStudent(student) {
    if (!student.controlNumber) {
        return 'El número de control es obligatorio.';
    }
    if (!student.nombre) {
        return 'El nombre es obligatorio.';
    }
    if (!student.apellido) {
        return 'El apellido es obligatorio.';
    }
    if (!student.fechaNacimiento) {
        return 'La fecha de nacimiento es obligatoria.';
    }
    if (!student.carrera) {
        return 'La carrera es obligatoria.';
    }
    if (!student.planEstudios) {
        return 'El plan de estudios es obligatorio.';
    }

    if (!DATE_REGEX.test(student.fechaNacimiento)) {
        return 'La fecha de nacimiento debe tener el formato YYYY-MM-DD.';
    }

    return null; // No errors
}

module.exports = {
    validateStudent
}