const inventario = [
  { nombre: "Manzana", categoria: "fruta" },
  { nombre: "Banana", categoria: "fruta" },
  { nombre: "Silla", categoria: "mueble" },
  { nombre: "Mesa", categoria: "mueble" },
  { nombre: "Naranja", categoria: "fruta" },
  { nombre: "Teclado", categoria: "tecnologia" }
];

const contenedor = document.getElementById("contenedorInventario");
const btnTodos = document.getElementById("btnTodos");
const btnFrutas = document.getElementById("btnFrutas");

function renderizar(elementos) {
  contenedor.innerHTML = "";
  
  elementos.forEach(item => {
    const div = document.createElement("div");
    div.textContent = item.nombre;
    div.classList.add("caja");
    contenedor.appendChild(div);
  });
}

// Mostrar todos al iniciar
renderizar(inventario);

// Evento para mostrar todos
btnTodos.addEventListener("click", () => {
  renderizar(inventario);
});

// Evento para filtrar usando el método filter
btnFrutas.addEventListener("click", () => {
  const soloFrutas = inventario.filter(item => item.categoria === "fruta");
  renderizar(soloFrutas);
});
