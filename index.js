const meriendas = ["Café con leche", "Tostadas", "Medialunas", "Yogur con cereales", "Jugo de naranja"];

const contenedorLista = document.getElementById("listaMeriendas");
const btnContar = document.getElementById("btnContar");
const textoTotal = document.getElementById("totalMeriendas");

meriendas.forEach(merienda => {
  const div = document.createElement("div");
  div.textContent = merienda;
  div.classList.add("caja"); 
  contenedorLista.appendChild(div);
});

btnContar.addEventListener("click", () => {
  textoTotal.textContent = "El menú tiene " + meriendas.length + " opciones.";
});