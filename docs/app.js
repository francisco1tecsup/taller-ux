const formulario = document.getElementById("formulario-nota");
const campoNota = document.getElementById("nota");
const listaNotas = document.getElementById("lista-notas");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const estadoVacio = document.getElementById("estado-vacio");
const botonDeshacer = document.getElementById("deshacer");

let siguienteId = 1;
let ultimaEliminacion = null;

function mostrarMensaje(texto, tipo = "info") {
  mensaje.textContent = texto;
  mensaje.className = `mensaje ${tipo}`;
}

function actualizarResumen() {
  const cantidad = listaNotas.children.length;
  contador.textContent = cantidad;
  contador.setAttribute("aria-label", `${cantidad} ${cantidad === 1 ? "nota" : "notas"}`);
  estadoVacio.hidden = cantidad > 0;
}

function crearNota(texto, id) {
  const elemento = document.createElement("li");
  elemento.className = "nota-item";
  elemento.dataset.id = String(id);

  const contenido = document.createElement("p");
  contenido.className = "nota-texto";
  contenido.textContent = texto;

  const botonEliminar = document.createElement("button");
  botonEliminar.type = "button";
  botonEliminar.className = "boton boton-eliminar";
  botonEliminar.textContent = "Eliminar";
  botonEliminar.setAttribute("aria-label", `Eliminar nota: ${texto}`);

  botonEliminar.addEventListener("click", () => eliminarNota(elemento, texto, id));

  elemento.append(contenido, botonEliminar);
  return elemento;
}

function eliminarNota(elemento, texto, id) {
  ultimaEliminacion = { texto, id };
  elemento.remove();
  actualizarResumen();
  botonDeshacer.hidden = false;
  mostrarMensaje("Nota eliminada. Puedes deshacer esta acción.", "info");
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const texto = campoNota.value.trim();

  if (texto.length === 0) {
    campoNota.setAttribute("aria-invalid", "true");
    mostrarMensaje("Escribe una nota antes de agregarla.", "error");
    campoNota.focus();
    return;
  }
  const n = Number(texto);
  campoNota.setAttribute("aria-invalid", "true");
  if (!Number.isInteger(n) || n<0 || n>20) {
    mostrarMensaje("Escribe una valor numerico entre 0 y 20.", "error");
    campoNota.focus();
    return;
  }

  campoNota.removeAttribute("aria-invalid");
  const id = siguienteId++;
  listaNotas.appendChild(crearNota(texto, id));
  formulario.reset();
  actualizarResumen();
  mostrarMensaje("Nota agregada correctamente.", "exito");
  campoNota.focus();
});

campoNota.addEventListener("input", () => {
  if (campoNota.value.trim().length > 0) {
    campoNota.removeAttribute("aria-invalid");
  }
});

botonDeshacer.addEventListener("click", () => {
  if (!ultimaEliminacion) return;

  const { texto, id } = ultimaEliminacion;
  listaNotas.appendChild(crearNota(texto, id));
  ultimaEliminacion = null;
  botonDeshacer.hidden = true;
  actualizarResumen();
  mostrarMensaje("Se recuperó la nota eliminada.", "exito");
});

actualizarResumen();
