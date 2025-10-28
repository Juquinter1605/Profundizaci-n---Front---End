document.addEventListener('DOMContentLoaded', () => {
  const pelicula = JSON.parse(localStorage.getItem('peliculaSeleccionada'));
  const contenedor = document.getElementById('detalle');

  if (!pelicula) {
    contenedor.innerHTML = "<p>No se encontró la película.</p>";
    return;
  }

  contenedor.innerHTML = `
  <img class="poster" src="${pelicula.imagen}" alt="${pelicula.titulo}">
  <h2>${pelicula.titulo}</h2>
  <p><strong>Año:</strong> ${pelicula.anio}</p>
  <p><strong>Género:</strong> ${pelicula.genero}</p>
  <p>${pelicula.descripcion}</p>
  <button onclick="window.location.href='index.html'">Volver</button>

  <div class="comentarios">
    <h3>Comentarios</h3>
    <textarea id="comentarioTexto" placeholder="Escribe un comentario..."></textarea>
    <button id="btnComentar">Comentar</button>
    <div id="listaComentarios"></div>
  </div>
`;

  const btn = document.getElementById('btnComentar');
  const lista = document.getElementById('listaComentarios');
  const input = document.getElementById('comentarioTexto');

  // Cargar comentarios guardados
  const clave = `comentarios_${pelicula.id}`;
  let comentarios = JSON.parse(localStorage.getItem(clave)) || [];
  renderComentarios();

  btn.addEventListener('click', () => {
    const texto = input.value.trim();
    if (texto === '') return;
    comentarios.push(texto);
    localStorage.setItem(clave, JSON.stringify(comentarios));
    input.value = '';
    renderComentarios();
  });

  function renderComentarios() {
    lista.innerHTML = '';
    comentarios.forEach(c => {
      const div = document.createElement('div');
      div.classList.add('comentario');
      div.textContent = c;
      lista.appendChild(div);
    });
  }
});
