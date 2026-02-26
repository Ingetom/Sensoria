document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('depressionTest');
  const questions = Array.from(document.querySelectorAll('.question'));
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const submitBtn = document.getElementById('submitBtn');
  const progressBar = document.getElementById('progressBar');

  let currentQuestion = 0;

  // === Progreso ===
  function updateProgressBar() {
    if (!progressBar) return;
    const total = questions.length;
    const porcentaje = ((currentQuestion + 1) / total) * 100;
    progressBar.style.width = porcentaje + '%';
  }

  // === Mostrar preguntas ===
  function showQuestion(index) {
    questions.forEach((q, i) => q.style.display = i === index ? 'block' : 'none');

    prevBtn.style.display = index > 0 ? 'inline-block' : 'none';
    nextBtn.style.display = index < questions.length - 1 ? 'inline-block' : 'none';
    submitBtn.style.display = index === questions.length - 1 ? 'inline-block' : 'none';

    updateProgressBar();
  }

  if (questions.length > 0) showQuestion(0);

  // === Botón siguiente ===
  nextBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const selected = questions[currentQuestion].querySelector('input[type="radio"]:checked');
    if (!selected) {
      alert("Por favor, selecciona una opción antes de continuar.");
      return;
    }
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      showQuestion(currentQuestion);
    }
  });

  // === Botón anterior ===
  prevBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentQuestion > 0) {
      currentQuestion--;
      showQuestion(currentQuestion);
    }
  });

  // === Envío del formulario ===
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let total = 0;
    const faltantes = [];

    for (let i = 1; i <= 21; i++) {
      const sel = document.querySelector(`input[name="q${i}"]:checked`);
      if (sel) {
        total += parseInt(sel.value, 10);
      } else {
        faltantes.push(i);
      }
    }

    if (faltantes.length > 0) {
      alert(`Por favor responde todas las preguntas antes de continuar. Faltan: ${faltantes.join(', ')}`);
      currentQuestion = faltantes[0] - 1;
      showQuestion(currentQuestion);
      return;
    }

    // === Interpretación ===
    let nivel = "";
    let icono = "";
    let color = "";

    if (total <= 13) {
      nivel = "Depresión mínima o ausencia de depresión";
      icono = "bi-emoji-smile";
      color = "text-success";
    } else if (total <= 19) {
      nivel = "Depresión leve";
      icono = "bi-emoji-neutral";
      color = "text-primary";
    } else if (total <= 28) {
      nivel = "Depresión moderada";
      icono = "bi-emoji-frown";
      color = "text-warning";
    } else {
      nivel = "Depresión severa";
      icono = "bi-emoji-tear";
      color = "text-danger";
    }

    // Riesgo suicida (ítem 9)
    const q9 = parseInt(document.querySelector('input[name="q9"]:checked').value, 10);
    const riesgo = q9 >= 2 ? "⚠️ Atención: respuestas que indican ideación suicida. Busca apoyo profesional." : "";

    // === Asignar datos al modal ===
    const iconoEl = document.getElementById('iconoResultado');
    iconoEl.className = `bi ${icono} fs-1 ${color}`;
    document.getElementById('nivelDepresion').textContent = nivel;
    document.getElementById('interpretacion').innerHTML = `<strong>Puntaje total:</strong> ${total}`;
    document.getElementById('alertaRiesgo').textContent = riesgo;
    document.getElementById('alertaRiesgo').className = riesgo ? 'text-danger fw-bold' : '';

    // === Mostrar modal Bootstrap ===
    const modal = new bootstrap.Modal(document.getElementById('resultadoModal'));
    modal.show();

    // === Reset al cerrar ===
    document.getElementById('volverInicio').addEventListener('click', () => {
      form.reset();
      currentQuestion = 0;
      showQuestion(0);
    });
  });
});

