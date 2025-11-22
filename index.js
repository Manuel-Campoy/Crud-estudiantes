const consoleUtils = require('./utils/consoleUtils');
const studentController = require('./controllers/studentController');

function main(){
    let running = true;
    while(running){
        const option = consoleUtils.showMainMenu();

        switch(option){
            case '1':
                studentController.addStudent();
                break;
            case '2':
                studentController.listStudents();
                break;
            case '3':
                studentController.searchStudent();
                break;
            case '4':
                studentController.updateStudent();
                break;
            case '5':
                studentController.deleteStudent();
                break;
            case '6':
                running = false;
                console.log("Terminando la aplicación. Adios!");
                break;
            default:
                console.log("Opción no válida. Intente de nuevo.");
        }

        // Vuelve al menú principal, espero a que el usuario presione una tecla
        if (running) {
            consoleUtils.pause();
        }
    }
}

main();