const tarjetas = document.querySelectorAll(".tarjeta");
const contadorTexto = document.getElementById("contadorSeleccion");

let seleccionadas = 0;

tarjetas.forEach(tarjeta => {
  tarjeta.addEventListener("click", (event) => {
    // Alternar la clase activo que defini en CSS
    event.target.classList.toggle("activo"); 
    
    // Contamos cuántas tarjetas tienen la clase activo
    const activas = document.querySelectorAll(".activo");
    contadorTexto.textContent = activas.length;
  });
});