// participacion.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("respuestaForm");
  const lista = document.getElementById("listaRespuestas");
  const mensajeGracias = document.getElementById("mensajeGracias");
  const MAX_RESPUESTAS = 10; // Máximo de respuestas visibles y guardadas

  // Función para cargar respuestas desde localStorage
  function cargarRespuestas() {
    const respuestas = JSON.parse(localStorage.getItem("respuestasNapalpi")) || [];
    lista.innerHTML = "";

    // Mostrar las respuestas más recientes arriba
    const respuestasMostradas = respuestas.slice(-MAX_RESPUESTAS).reverse();

    respuestasMostradas.forEach(r => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${r.nombre}</strong> <em>(${r.fecha})</em><br>
        1️⃣ ${r.p1}<br>
        2️⃣ ${r.p2}
      `;
      lista.appendChild(li);
    });
  }

  // Función para agregar nueva respuesta
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const p1 = document.getElementById("pregunta1").value.trim();
    const p2 = document.getElementById("pregunta2").value.trim();

    if (!nombre || !p1 || !p2) {
      alert("Por favor completá todos los campos.");
      return;
    }

    // Obtener fecha y hora actual
    const fecha = new Date().toLocaleString();

    // Crear objeto respuesta
    const nuevaRespuesta = { nombre, p1, p2, fecha };

    // Guardar en localStorage
    const respuestas = JSON.parse(localStorage.getItem("respuestasNapalpi")) || [];
    respuestas.push(nuevaRespuesta);

    // Limitar la cantidad de respuestas guardadas
    if (respuestas.length > MAX_RESPUESTAS) {
      respuestas.shift(); // eliminar la respuesta más antigua
    }

    localStorage.setItem("respuestasNapalpi", JSON.stringify(respuestas));

    // Limpiar el formulario
    form.reset();

    // Cargar respuestas actualizadas
    cargarRespuestas();

    // Mostrar mensaje de agradecimiento
    mensajeGracias.textContent = "¡Gracias por participar!";
    setTimeout(() => {
      mensajeGracias.textContent = "";
    }, 3000);
  });

  // Cargar respuestas al inicio
  cargarRespuestas();
});
