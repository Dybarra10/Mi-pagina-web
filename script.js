// Fondo dinámico con HSL (suave y seguro)
(function () {
  let lastHue = 210;
  document.addEventListener('mousemove', (e) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const hue = Math.round((e.clientX / w) * 360);
    const lightness = 88 - Math.round((e.clientY / h) * 18); // 70–88%
    lastHue = lastHue + (hue - lastHue) * 0.15;
    document.body.style.backgroundColor = `hsl(${lastHue.toFixed(0)}, 40%, ${lightness}%)`;
  });
})();

// Espera a que el DOM esté listo antes de tocar elementos
document.addEventListener('DOMContentLoaded', () => {
  // Referencias seguras
  const listaCarrito = document.getElementById('listaCarrito');
  const contadorCarrito = document.getElementById('contadorCarrito');
  const galeria = document.getElementById('galeria');
  const inputUrl = document.getElementById('inputUrl');
  const btnAgregar = document.getElementById('btnAgregar');
  const listaTareas = document.getElementById('listaTareas');
  const inputTarea = document.getElementById('inputTarea');
  const btnAgregarTarea = document.getElementById('btnAgregarTarea');
  const btnEliminarTarea = document.getElementById('btnEliminarTarea');

  // Verificaciones mínimas para evitar errores si falta algún nodo
  if (!listaCarrito || !contadorCarrito) {
    console.warn('Carrito: faltan elementos en el DOM');
  }
  if (!galeria) {
    console.warn('Galería: falta el contenedor #galeria');
  }

  // ---------------------------
  // Carrito de compras
  // ---------------------------
  const carrito = [];

  function renderCarrito() {
    if (!listaCarrito || !contadorCarrito) return;

    listaCarrito.innerHTML = '';

    if (carrito.length === 0) {
      const li = document.createElement('li');
      li.className = 'list-item';
      li.textContent = 'Tu carrito está vacío';
      listaCarrito.appendChild(li);
    } else {
      // Agrupar por nombre
      const mapa = carrito.reduce((acc, nombre) => {
        acc[nombre] = (acc[nombre] || 0) + 1;
        return acc;
      }, {});
      Object.entries(mapa).forEach(([nombre, cantidad]) => {
        const li = document.createElement('li');
        li.className = 'list-item';
        li.textContent = `${nombre} (x${cantidad})`;
        listaCarrito.appendChild(li);
      });
    }

    contadorCarrito.textContent = String(carrito.length);
  }

  // Delegación de eventos para botones Agregar/Quitar
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.classList.contains('add-btn')) {
      const card = target.closest('.producto');
      const nombre = card?.querySelector('.card-title')?.textContent?.trim();
      if (nombre) {
        carrito.push(nombre);
        renderCarrito();
      }
    }

    if (target.classList.contains('remove-btn')) {
      const card = target.closest('.producto');
      const nombre = card?.querySelector('.card-title')?.textContent?.trim();
      if (nombre) {
        const idx = carrito.indexOf(nombre);
        if (idx !== -1) {
          carrito.splice(idx, 1);
          renderCarrito();
        }
      }
    }
  });

  renderCarrito();

  // ---------------------------
  // Agregar imagen por URL
  // ---------------------------
  function crearTarjeta(src) {
    const article = document.createElement('article');
    article.className = 'card producto';
    article.innerHTML = `
      <img src="${src}" class="card-img-top" alt="Nuevo coleccionable agregado por URL">
      <div class="card-body">
        <h5 class="card-title">Nuevo coleccionable</h5>
        <p class="card-text">Agregado manualmente por URL</p>
      </div>
      <div class="card-actions">
        <button class="btn btn-success add-btn" type="button">Agregar</button>
        <button class="btn btn-danger remove-btn" type="button">Quitar</button>
      </div>
    `;
    return article;
  }

  if (btnAgregar && inputUrl && galeria) {
    btnAgregar.addEventListener('click', () => {
      const url = inputUrl.value.trim();
      if (!url) return;

      // Validación básica de URL
      try {
        new URL(url);
      } catch {
        alert('URL no válida');
        return;
      }

      galeria.prepend(crearTarjeta(url));
      inputUrl.value = '';
    });
  }

  // ---------------------------
  // Lista de tareas
  // ---------------------------
  if (btnAgregarTarea && inputTarea && listaTareas) {
    btnAgregarTarea.addEventListener('click', () => {
      const texto = inputTarea.value.trim();
      if (!texto) return;
      const li = document.createElement('li');
      li.className = 'list-item';
      li.textContent = texto;
      listaTareas.appendChild(li);
      inputTarea.value = '';
    });
  }

  if (btnEliminarTarea && listaTareas) {
    btnEliminarTarea.addEventListener('click', () => {
      const primero = listaTareas.firstElementChild;
      if (primero) listaTareas.removeChild(primero);
    });
  }
});

