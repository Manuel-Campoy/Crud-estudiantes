const readlineSync = require('readline-sync');

function showMainMenu() {
    console.log('\n======================================');
    console.log('       CRUD de Estudiantes');
    console.log('======================================');
    console.log('1. Agregar nuevo estudiante (Create)');
    console.log('2. Listar todos los estudiantes (Read)');
    console.log('3. Buscar estudiante (Search)');
    console.log('4. Actualizar estudiante (Update)');
    console.log('5. Eliminar estudiante (Delete)');
    console.log('6. Salir');
    console.log('======================================');
    return readlineSync.question('Seleccione una opcion: '); 
}

function promptStudentData(initialControlNumber = '') {
    const student = {};

    student.controlNumber = readlineSync.question('Numero de Control: ', {
        defaultInput: initialControlNumber
    });
    student.nombre = readlineSync.question('Nombre: ');
    student.apellido = readlineSync.question('Apellido: ');
    student.fechaNacimiento = readlineSync.question('Fecha de Nacimiento (YYYY-MM-DD): ');
    student.carrera = readlineSync.question('Carrera: ');
    student.planEstudios = readlineSync.question('Plan de Estudios: ');

    return student;
}

function pause() {
    console.log('\nPresione Enter para continuar...');
    readlineSync.keyInPause();
}

function displayStudents(students) {
    students.forEach((s) => {
        console.log(`\nNumero de Control: ${s.controlNumber}`);
        console.log(`Nombre completo: ${s.nombre} ${s.apellido}`);
        console.log(`Fecha de Nacimiento: ${s.fechaNacimiento}`);
        console.log(`Carrera: ${s.carrera}`);
        console.log(`Plan de Estudios: ${s.planEstudios}`);
        console.log('--------------------------------------');
    });
}

module.exports = {
    showMainMenu,
    promptStudentData,
    pause,
    displayStudents,
    question: readlineSync.question
};