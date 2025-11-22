const repository = require('../repositories/studentRepository');
const { validateStudent } = require('../models/studentModel');
const consoleUtils = require('../utils/consoleUtils');

// 1. Agregar Estudiante (Create)
function addStudent() {
    console.log('\n--- Agregar Nuevo Estudiante ---');
    let studentData = consoleUtils.promptStudentData();

    // Validar datos
    const validationError = validateStudent(studentData);
    if (validationError) {
        console.error(`\nERROR de validación: ${validationError}`);
        return;
    }

    // Verificar unicidad del Número de Control
    if (repository.findByControlNumber(studentData.controlNumber)) {
        console.error('\nERROR: Ya existe un estudiante con ese número de control.');
        return;
    }

    // Guardar
    repository.save(studentData);
    console.log('\nEstudiante agregado con éxito.');
}

// 2. Listar Estudiantes (Read)
function listStudents() {
    const students = repository.findAll();
    consoleUtils.displayStudents(students);
}

// 3. Buscar Estudiante (Search)
function searchStudent() {
    console.log('\n--- Buscar Estudiante ---');
    const query = consoleUtils.question('Ingrese número de control o parte del nombre: ').toLowerCase();
    
    const students = repository.findAll();
    
    const results = students.filter(s => 
        s.controlNumber.toLowerCase().includes(query) || 
        s.nombre.toLowerCase().includes(query) ||
        s.apellido.toLowerCase().includes(query)
    );

    if (results.length > 0) {
        console.log(`\n${results.length} resultado(s) encontrado(s):`);
        consoleUtils.displayStudents(results);
    } else {
        console.log('No se encontraron estudiantes con ese criterio de búsqueda.');
    }
}

// 4. Actualizar Estudiante (Update)
function updateStudent() {
    console.log('\n--- Actualizar Estudiante ---');
    const controlNumber = consoleUtils.question('Ingrese el NÚMERO DE CONTROL del estudiante a actualizar: ');
    
    const existingStudent = repository.findByControlNumber(controlNumber);

    if (!existingStudent) {
        console.log(`ERROR: No se encontró estudiante con número de control: ${controlNumber}`);
        return;
    }

    console.log('\n--- Datos Actuales ---');
    consoleUtils.displayStudents([existingStudent]);

    console.log('\nIngrese los nuevos datos (deje vacío para mantener el valor actual).');
    
    // Crear un objeto para almacenar solo los datos que el usuario modifica
    const updatedData = {};

    // El número de control NO debería ser editable o requeriría lógica extra para validar unicidad.
    // Aquí pedimos los demás campos.
    const newNombre = consoleUtils.question(`Nombre (${existingStudent.nombre}): `);
    if (newNombre) updatedData.nombre = newNombre;

    const newApellido = consoleUtils.question(`Apellido (${existingStudent.apellido}): `);
    if (newApellido) updatedData.apellido = newApellido;

    const newFechaNacimiento = consoleUtils.question(`Fecha de nacimiento (YYYY-MM-DD) (${existingStudent.fechaNacimiento}): `);
    if (newFechaNacimiento) {
        const validationError = validateStudent({...existingStudent, fechaNacimiento: newFechaNacimiento});
        if (validationError) {
             console.error(`\nERROR de validación en la fecha: ${validationError}`);
             return;
        }
        updatedData.fechaNacimiento = newFechaNacimiento;
    }

    const newCarrera = consoleUtils.question(`Carrera (${existingStudent.carrera}): `);
    if (newCarrera) updatedData.carrera = newCarrera;

    const newPlanEstudios = consoleUtils.question(`Plan de estudios (${existingStudent.planEstudios}): `);
    if (newPlanEstudios) updatedData.planEstudios = newPlanEstudios;

    // Si no se actualizó nada
    if (Object.keys(updatedData).length === 0) {
        console.log('\nNo se realizaron cambios.');
        return;
    }
    
    // Aplicar la actualización
    const success = repository.updateByControlNumber(controlNumber, updatedData);
    if (success) {
        console.log('\nEstudiante actualizado con éxito.');
    } else {
        // En teoría no debería pasar si ya se verificó arriba
        console.error('ERROR al actualizar el estudiante.'); 
    }
}

// 5. Eliminar Estudiante (Delete)
function deleteStudent() {
    console.log('\n--- Eliminar Estudiante ---');
    const controlNumber = consoleUtils.question('Ingrese el NÚMERO DE CONTROL del estudiante a eliminar: ');
    
    const existingStudent = repository.findByControlNumber(controlNumber);

    if (!existingStudent) {
        console.log(`ERROR: No se encontró estudiante con número de control: ${controlNumber}`);
        return;
    }
    
    consoleUtils.displayStudents([existingStudent]);
    
    // Confirmación
    const confirmation = consoleUtils.question('¿Está seguro que desea eliminar este estudiante? (s/N): ').toLowerCase();

    if (confirmation === 's') {
        const success = repository.deleteByControlNumber(controlNumber);
        if (success) {
            console.log('\nEstudiante eliminado con éxito.');
        } else {
            console.error('ERROR al eliminar el estudiante.');
        }
    } else {
        console.log('Operación de eliminación cancelada.');
    }
}


module.exports = {
    addStudent,
    listStudents,
    searchStudent,
    updateStudent,
    deleteStudent
};