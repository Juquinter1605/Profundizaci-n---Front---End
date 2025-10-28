const peliculas = [
  {
    id: 1,
    titulo: "Rush: Pasión y Gloria",
    anio: 2013,
    genero: "Acción, Biografía, Deportes",
    descripcion: "Basada en la rivalidad real entre los pilotos James Hunt y Niki Lauda en la Fórmula 1 durante los años 70.",
    imagen: "img/rush.jpg"
  },
  {
    id: 2,
    titulo: "Ford vs Ferrari",
    anio: 2019,
    genero: "Drama, Automovilismo",
    descripcion: "La intensa rivalidad entre Ford y Ferrari en la carrera de Le Mans de 1966.",
    imagen: "img/fordvsferrari.jpg"
  },
  {
    id: 3,
    titulo: "Senna",
    anio: 2010,
    genero: "Documental, Deportes",
    descripcion: "Documental sobre la vida del legendario piloto brasileño Ayrton Senna.",
    imagen: "img/senna.jpg"
  }
];

function mostrarPeliculas(lista) {
  const contenedor = document.getElementById('peliculas');
  contenedor.innerHTML = '';

  lista.forEach(pelicula => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${pelicula.imagen}" alt="${pelicula.titulo}">
      <h3>${pelicula.titulo}</h3>
      <p><strong>Año:</strong> ${pelicula.anio}</p>
      <p><strong>Género:</strong> ${pelicula.genero}</p>
      <p>${pelicula.descripcion}</p>
      <button onclick="verDetalles(${pelicula.id})">Ver Detalles</button>
    `;
    contenedor.appendChild(card);
  });
}

function verDetalles(id) {
  const pelicula = peliculas.find(p => p.id === id);
  localStorage.setItem('peliculaSeleccionada', JSON.stringify(pelicula));
  window.location.href = 'movie.html';
}

// FILTROS
const inputBusqueda = document.getElementById('busqueda');
const selectGenero = document.getElementById('filtro-genero');

function filtrarPeliculas() {
  const texto = inputBusqueda.value.toLowerCase();
  const genero = selectGenero.value;

  const filtradas = peliculas.filter(p => {
    const coincideTexto = p.titulo.toLowerCase().includes(texto);
    const coincideGenero = genero === '' || p.genero.includes(genero);
    return coincideTexto && coincideGenero;
  });

  mostrarPeliculas(filtradas);
}

inputBusqueda.addEventListener('input', filtrarPeliculas);
selectGenero.addEventListener('change', filtrarPeliculas);

document.addEventListener('DOMContentLoaded', () => mostrarPeliculas(peliculas));
