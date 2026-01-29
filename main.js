// Referencias a elementos
const formTarea = document.getElementById("formTarea");
const inputTarea = document.getElementById("inputTarea");
const listaTareas = document.getElementById("listaTareas");
const alertaExito = document.getElementById("alertaExito");

// Manejar envío del formulario
formTarea.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = inputTarea.value.trim();
  if (texto === "") {
    return;
  }

  // Crear elemento de la lista
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  const spanTexto = document.createElement("span");
  spanTexto.textContent = texto;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.className = "btn btn-sm btn-danger";

  // Evento para eliminar tarea
  btnEliminar.addEventListener("click", function () {
    listaTareas.removeChild(li);
  });

  li.appendChild(spanTexto);
  li.appendChild(btnEliminar);
  listaTareas.appendChild(li);

  // Limpiar input
  inputTarea.value = "";
  inputTarea.focus();

  // Mostrar alerta de éxito temporalmente
  alertaExito.classList.remove("d-none");
  setTimeout(function () {
    alertaExito.classList.add("d-none");
  }, 1500);
});
