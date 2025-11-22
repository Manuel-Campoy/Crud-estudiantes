# Prompts de IA Utilizados

## Objetivo: Obtener la mejor herramienta para entrada síncrona en consola.
**Prompt:** "Cuál es la mejor manera de obtener entrada de usuario síncrona en una aplicación Node.js de línea de comandos, sin usar el módulo nativo 'readline' que es asíncrono?"
**Idea/Código generado/mejorado:** La IA sugirió el paquete `readline-sync` o `prompt-sync`. Elegí `readline-sync` por su sencillez para la lógica del menú, y esta decisión fue clave para implementar el flujo de `index.js` y `consoleUtils.js`.

## Objetivo: Estructura modular para manejo de JSON.
**Prompt:** "Dame un ejemplo de código para un repositorio en Node.js que maneje la lectura y escritura de un array de objetos en un archivo JSON local, usando el módulo 'fs' y asegurando que se use JSON.parse y JSON.stringify."
**Idea/Código generado/mejorado:** La IA proporcionó la estructura de las funciones `readStudents` y `writeStudents` en `studentRepository.js`, incluyendo la lógica para manejar la serialización/deserialización (`JSON.parse` y `JSON.stringify`) y el manejo de rutas con `path.join`. Esto reforzó la responsabilidad única del módulo `repositories`.

## Objetivo: Validación de formato de fecha.
**Prompt:** "Necesito una expresión regular en JavaScript para validar el formato de fecha 'YYYY-MM-DD'."
**Idea/Código generado/mejorado:** La IA proporcionó la expresión regular `/^\d{4}-\d{2}-\d{2}$/`, que se utilizó en `studentModel.js` para cumplir con el criterio de validación de datos.

