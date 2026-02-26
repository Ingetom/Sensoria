
document.getElementById("submitBtn").addEventListener("click", function(event) {
  event.preventDefault();

  // 🔹 Datos del participante
  const nombre = document.getElementById("nombre").value;
  const edad = parseInt(document.getElementById("edad").value);
  const genero = document.querySelector('input[name="genero"]:checked')?.value;

  if (!nombre || !edad || !genero) {
    alert("Por favor completa los datos del participante.");
    return;
  }

  // 🔹 Calcular puntuaciones
  let totalEstado = 0;
  let totalRasgo = 0;

  for (let i = 1; i <= 40; i++) {
    const respuesta = document.querySelector(`input[name="q${i}"]:checked`);
    if (!respuesta) {
      alert(`Por favor responde la pregunta ${i}.`);
      return;
    }
    if (i <= 20) totalEstado += parseInt(respuesta.value);
    else totalRasgo += parseInt(respuesta.value);
  }

  // 🔹 Determinar grupo etario
  const grupo = edad >= 18 ? "adulto" : "adolescente";

  // 🔹 Tablas corregidas
  const tablas = {
    adulto: {
      masculino: {
        AE: [
          { rango: [29, 60], categoria: "Alta" },
          { rango: [20, 28], categoria: "Sobre promedio" },
          { rango: [19, 19], categoria: "Promedio" },
          { rango: [14, 18], categoria: "Tendencia al promedio" },
          { rango: [0, 13], categoria: "Baja" }
        ],
        AR: [
          { rango: [26, 60], categoria: "Alta" },
          { rango: [20, 25], categoria: "Sobre promedio" },
          { rango: [19, 19], categoria: "Promedio" },
          { rango: [14, 18], categoria: "Tendencia al promedio" },
          { rango: [0, 13], categoria: "Baja" }
        ]
      },
      femenino: {
        AE: [
          { rango: [32, 60], categoria: "Alta" },
          { rango: [23, 31], categoria: "Sobre promedio" },
          { rango: [20, 22], categoria: "Promedio" },
          { rango: [15, 19], categoria: "Tendencia al promedio" },
          { rango: [0, 14], categoria: "Baja" }
        ],
        AR: [
          { rango: [33, 60], categoria: "Alta" },
          { rango: [26, 32], categoria: "Sobre promedio" },
          { rango: [24, 25], categoria: "Promedio" },
          { rango: [17, 23], categoria: "Tendencia al promedio" },
          { rango: [0, 16], categoria: "Baja" }
        ]
      }
    },
    adolescente: {
      masculino: {
        AE: [
          { rango: [32, 60], categoria: "Alta" },
          { rango: [22, 31], categoria: "Sobre promedio" },
          { rango: [20, 20], categoria: "Promedio" },
          { rango: [13, 19], categoria: "Tendencia al promedio" },
          { rango: [0, 12], categoria: "Baja" }
        ],
        AR: [
          { rango: [27, 60], categoria: "Alta" },
          { rango: [21, 26], categoria: "Sobre promedio" },
          { rango: [20, 20], categoria: "Promedio" },
          { rango: [15, 19], categoria: "Tendencia al promedio" },
          { rango: [0, 14], categoria: "Baja" }
        ]
      },
      femenino: {
        AE: [
          { rango: [33, 60], categoria: "Alta" },
          { rango: [23, 32], categoria: "Sobre promedio" },
          { rango: [21, 22], categoria: "Promedio" },
          { rango: [16, 20], categoria: "Tendencia al promedio" },
          { rango: [0, 15], categoria: "Baja" }
        ],
        AR: [
          { rango: [33, 60], categoria: "Alta" },
          { rango: [26, 32], categoria: "Sobre promedio" },
          { rango: [22, 25], categoria: "Promedio" },
          { rango: [17, 21], categoria: "Tendencia al promedio" },
          { rango: [0, 16], categoria: "Baja" }
        ]
      }
    }
  };

  // 🔹 Función para obtener categoría
  function obtenerCategoria(valor, tabla) {
    for (const item of tabla) {
      if (valor >= item.rango[0] && valor <= item.rango[1]) {
        return item.categoria;
      }
    }
    return "Sin categoría";
  }

  // 🔹 Interpretaciones
  const catEstado = obtenerCategoria(totalEstado, tablas[grupo][genero].AE);
  const catRasgo = obtenerCategoria(totalRasgo, tablas[grupo][genero].AR);

  // 🔹 Explicaciones
  const explicaciones = {
    "Baja": "Indica un nivel bajo de ansiedad. La persona suele manejar bien las situaciones estresantes y mantiene la calma.",
    "Tendencia al promedio": "Sugiere una ligera tendencia hacia la ansiedad en ciertos contextos, pero generalmente dentro de los rangos normales.",
    "Promedio": "Refleja un nivel típico de ansiedad. Puede experimentar preocupación o tensión en circunstancias específicas.",
    "Sobre promedio": "Indica que la persona puede sentirse ansiosa con frecuencia y podría beneficiarse de estrategias de manejo del estrés.",
    "Alta": "Sugiere un nivel elevado de ansiedad. Es recomendable evaluar posibles factores de estrés y considerar apoyo psicológico."
  };

  // 🔹 Mostrar resultados en modal
  const modal = document.getElementById("modalResultado");
  const resultadoContenido = document.getElementById("resultadoContenido");

  resultadoContenido.innerHTML = `
    <h2>🧾 Resultado del Inventario STAI</h2>
    <p><strong>Nombre:</strong> ${nombre}</p>
    <p><strong>Edad:</strong> ${edad} años</p>
    <p><strong>Género:</strong> ${genero}</p>
    <hr>
    <h3>Ansiedad Estado (A/E): ${totalEstado} puntos</h3>
    <p><strong>Categoría:</strong> ${catEstado}</p>
    <p><em>${explicaciones[catEstado]}</em></p>
    <hr>
    <h3>Ansiedad Rasgo (A/R): ${totalRasgo} puntos</h3>
    <p><strong>Categoría:</strong> ${catRasgo}</p>
    <p><em>${explicaciones[catRasgo]}</em></p>
  `;

  modal.style.display = "block";

  // 🔹 Cerrar modal
  document.querySelector(".close-btn").onclick = () => (modal.style.display = "none");
  window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
  };
});

