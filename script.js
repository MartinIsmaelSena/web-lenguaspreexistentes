// ============================
// 1. VIDEO DE INTRODUCCIÓN
// ============================
const intro = document.getElementById('intro');
const introVideo = document.getElementById('introVideo');
const exitBtn = document.getElementById('exitBtn');

exitBtn.addEventListener('click', () => {
  intro.style.display = 'none';
  introVideo.pause();
});

// También ocultar video automáticamente al finalizar
introVideo.addEventListener('ended', () => {
  intro.style.display = 'none';
});

// ============================
// 2. ANIMACIÓN DE SECCIONES AL SCROLL
// ============================
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll('.info-section, .quiz-container, .challenge-container').forEach((section) => {
  gsap.from(section, {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none none',
    },
  });
});

// ============================
// 3. CARRUSEL DE IMÁGENES
// ============================
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-img');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) slide.classList.add('active');
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Cambiar slide cada 4 segundos
setInterval(nextSlide, 4000);

// ============================
// 4. QUIZ INTERACTIVO
// ============================
const startQuizBtn = document.getElementById('startQuiz');
const playerNameInput = document.getElementById('playerName');
const quizDiv = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const scoreEl = document.getElementById('score');

let quizIndex = 0;
let score = 0;
let playerName = '';

const quizQuestions = [
  {
    q: "En qué año ocurrió la Masacre de Napalpí?",
    options: ["1924", "1918", "1930"],
    answer: 0
  },
  {
    q: "Dónde se encuentra Napalpí?",
    options: ["Chaco, Argentina", "Salta, Argentina", "Formosa, Argentina"],
    answer: 0
  },
  {
    q: "Quiénes fueron atacados?",
    options: ["Comunidades indígenas", "Soldados", "Ministros del gobierno"],
    answer: 0
  }
];

function loadQuiz() {
  if (quizIndex >= quizQuestions.length) {
    questionEl.innerHTML = `¡Felicidades ${playerName}! Tu puntaje final es ${score} / ${quizQuestions.length}`;
    answersEl.innerHTML = '';
    return;
  }

  const q = quizQuestions[quizIndex];
  questionEl.textContent = q.q;
  answersEl.innerHTML = '';

  q.options.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.classList.add('challenge-btn');
    btn.addEventListener('click', () => {
      if (i === q.answer) score++;
      quizIndex++;
      loadQuiz();
    });
    answersEl.appendChild(btn);
  });

  scoreEl.textContent = `Puntaje: ${score} / ${quizQuestions.length}`;
}

startQuizBtn.addEventListener('click', () => {
  if (!playerNameInput.value.trim()) {
    alert("Ingresa tu nombre para comenzar el quiz");
    return;
  }
  playerName = playerNameInput.value.trim();
  startQuizBtn.style.display = 'none';
  playerNameInput.style.display = 'none';
  quizDiv.classList.remove('hidden');
  loadQuiz();
});

// ============================
// 5. DESAFÍO INTERACTIVO
// ============================
const challengeQuestionEl = document.getElementById('challengeQuestion');
const challengeBtns = document.querySelectorAll('.challenge-btn');
const challengeScoreEl = document.getElementById('challengeScore');

let challengeScore = 0;
let challengeIndex = 0;

const challengeQuestions = [
  {
    q: "¿Qué grupo fue reprimido en Napalpí?",
    options: ["Indígenas Qom y Mocoví", "Soldados Argentinos", "Ministros del gobierno"],
    answer: 0
  },
  {
    q: "¿Cuál fue la principal causa del conflicto?",
    options: ["Explotación laboral y tierras", "Robo de ganado", "Conflicto religioso"],
    answer: 0
  }
];

function loadChallenge() {
  if (challengeIndex >= challengeQuestions.length) {
    challengeQuestionEl.textContent = `¡Desafío completado! Puntaje: ${challengeScore} / ${challengeQuestions.length}`;
    challengeBtns.forEach(btn => btn.style.display = 'none');
    return;
  }

  const q = challengeQuestions[challengeIndex];
  challengeQuestionEl.textContent = q.q;

  challengeBtns.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.onclick = () => {
      if (i === q.answer) challengeScore++;
      challengeIndex++;
      loadChallenge();
    };
  });

  challengeScoreEl.textContent = `Puntaje: ${challengeScore} / ${challengeQuestions.length}`;
}

loadChallenge();

botonSaltar.addEventListener('click', () => {
  video.pause();
  videoContainer.classList.add('fade-out');
  setTimeout(() => {
    videoContainer.style.display = 'none';
  }, 1000);
});

document.addEventListener("DOMContentLoaded", () => {
  const qr = document.getElementById("qrImage");
  qr.style.opacity = 0;
  qr.style.transition = "opacity 1.5s ease";

  setTimeout(() => {
    qr.style.opacity = 1;
  }, 1000);
});

// Seleccionamos elementos
// Seleccionamos elementos
const form = document.getElementById("respuestaForm");
const lista = document.getElementById("listaRespuestas");
const mensajeGracias = document.getElementById("mensajeGracias");

// Configuración
const MAX_RESPUESTAS = 10; // máximo de respuestas visibles

// Función para cargar las respuestas desde localStorage
function cargarRespuestas() {
  const respuestas = JSON.parse(localStorage.getItem("respuestasNapalpi")) || [];
  lista.innerHTML = "";

  // Mostrar las respuestas más recientes arriba
  const recientes = respuestas.slice(-MAX_RESPUESTAS).reverse();

  recientes.forEach(r => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${r.nombre}</strong> - <em>${r.fecha}</em><br>
                    1️⃣ ${r.p1}<br>
                    2️⃣ ${r.p2}`;
    lista.appendChild(li);
  });
}

// Evento al enviar el formulario
form.addEventListener("submit", e => {
  e.preventDefault(); // Evita que la página suba

  const nombre = document.getElementById("nombre").value.trim();
  const p1 = document.getElementById("pregunta1").value.trim();
  const p2 = document.getElementById("pregunta2").value.trim();

  if (!nombre || !p1 || !p2) {
    alert("Por favor completa todos los campos");
    return;
  }

  // Fecha y hora actual
  const fecha = new Date().toLocaleString();

  // Crear nueva respuesta
  const nueva = { nombre, p1, p2, fecha };

  // Guardar en localStorage
  const respuestas = JSON.parse(localStorage.getItem("respuestasNapalpi")) || [];
  respuestas.push(nueva);
  localStorage.setItem("respuestasNapalpi", JSON.stringify(respuestas));

  // Limitar cantidad de respuestas guardadas para no saturar
  if (respuestas.length > 50) {
    respuestas.splice(0, respuestas.length - 50);
    localStorage.setItem("respuestasNapalpi", JSON.stringify(respuestas));
  }

  // Limpiar formulario
  form.reset();

  // Mostrar mensaje de agradecimiento
  mensajeGracias.textContent = "¡Gracias por participar!";
  setTimeout(() => mensajeGracias.textContent = "", 3000);

  // Recargar respuestas
  cargarRespuestas();
});

// Cargar respuestas al iniciar
cargarRespuestas();
