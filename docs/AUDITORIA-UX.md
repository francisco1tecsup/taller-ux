# Auditoria a la aplicacion app notas

## Tabla de auditoría de las cinco heurísticas de Nielsen

| Heurística | Problema original | Solución aplicada | Gravedad |
| --- | --- | --- | --- |
| **Visibilidad del estado del sistema** | Al agregar una nota no se muestra ningún mensaje de confirmación. | Mostrar el mensaje "Nota agregada correctamente". | Alta |
| **Coincidencia entre el sistema y el mundo real** | El campo de texto muestra el placeholder "Escribe una nota" sin un label permanente. | Agregar un label "Su nota" y mensajes con lenguaje sencillo. | Media |
| **Control y libertad del usuario** | No hay una opción para eliminar notas ni recuperar una nota eliminada. | Incorporar un botón para eliminar cada nota y una opción para deshacer la última eliminación. | Alta |
| **Prevención de errores** | El sistema permite agregar notas vacías o espacion o letras | Validar el el texto antes de agregarlo y mostrar una advertencia. | Alta |
| **Reconocimiento antes que recuerdo** | No existe una distribucion visual que ayude a identificar las acciones y el contenido de la aplicación. | Separar la sección de ingreso de notas de la lista, utilizar títulos y mostrar botones claramente identificados. | Media |

## Justificacion de cambios

| Ley | Cambio propuesto | Justificacion |
| --- | --- | --- |
| **Fitts** | Botones con altura mínima de 50 pixeles y areas de interacción amplias. | Facilita seleccionar los botones, especialmente en dispositivos moviles. |
| **Hick** | Se establece "Agregar nota" como acción principal y se mantiene la opción de deshacer únicamente cuando corresponde. | Reduce las decisiones innecesarias y permite identificar rápidamente la acción principal. |
| **Miller** | Se divide la interfaz en dos partes: ingreso de una nueva nota y listado de notas ingresadas. | Agrupa la información en secciones reconocibles y reduce la carga cognitiva. |


