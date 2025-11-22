const fs = require('fs');
const path = require('path');

const FILE_PATH = path.join(__dirname, '..', 'students.json');

function readStudents() {
    try {
        if (!fs.existsSync(FILE_PATH)) {
            fs.writeFileSync(FILE_PATH, '[]', 'utf8');
            return [];
        }
        const data = fs.readFileSync(FILE_PATH, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error al leer el archivo de estudiantes:', error.message);
        return [];
    }
}

function writeStudents(students) {
    try {
        const data = JSON.stringify(students, null, 2);
        fs.writeFileSync(FILE_PATH, data, 'utf8');
    } catch (error) {
        console.error('Error al escribir en el archivo de estudiantes:', error.message);
    }
}

function findAll() {
    return readStudents();
}

function save(student) {
    const students = readStudents();
    students.push(student);
    writeStudents(students);
}

function updateByControlNumber(controlNumber, updateData) {
    let students = readStudents();
    const index = students.findIndex(s => s.controlNumber === controlNumber);

    if (index === -1) {
        return false;
    }

    students[index] = { ...students[index], ...updateData };
    writeStudents(students);
    return true;
}

function deleteByControlNumber(controlNumber) {
    const students = readStudents();
    const initialLength = students.length;
    const newStudents = students.filter(s => s.controlNumber !== controlNumber);

    if (newStudents.length < initialLength) {
        writeStudents(newStudents);
        return true;
    }
    return false;
}

function findByControlNumber(controlNumber) {
    const students = readStudents();
    return students.find(s => s.controlNumber === controlNumber);
}

module.exports = {
    findAll,
    save,
    updateByControlNumber,
    deleteByControlNumber,
    findByControlNumber
}