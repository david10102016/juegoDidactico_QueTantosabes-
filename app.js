const questions = [
  {
    question: "¿Cuál es la excusa favorita para no hacer la tarea de programación?",
    options: [
      "Se me borró el archivo misteriosamente. 👻",
      "Mi perro se comió el USB. 🐶💾",
      "Mi computadora se volvió rebelde y no quiso prender. 💻🔥",
      "Estaba en modo zen y decidí meditar en vez de programar. 🧘‍♂️"
    ],
    correctAnswers: "all",
    input: false,
    funnyMessages: [
      "¡Esa excusa nunca falla!",
      "Claro, siempre es culpa del USB perdido.",
      "La computadora rebelde es la mejor aliada.",
      "Modo zen ON, tarea OFF."
    ]
  },
  {
    question: "El peor error que puedes cometer en programación es:",
    options: [
      "Olvidar un punto y coma. ; 😱",
      "Escribir mal el nombre de una variable. 🐍",
      "No guardar el archivo antes de correrlo. 💾❌",
      "Pensar que copiar y pegar es programar. 🤡"
    ],
    correctAnswers: "all",
    input: false,
    funnyMessages: [
      "¡Error fatal detectado!",
      "¿Quién no ha olvidado un punto y coma?",
      "Guardar es para los débiles… o no.",
      "Copiar y pegar no es programación, es magia negra."
    ]
  },
  {
    question: "Cuando escuchas que tu ex se enamoró de alguien nuevo, tú:",
    options: [
      "Actualizas tu estado a 'debugging mi corazón roto'. 💔🐛",
      "Buscas en Google 'cómo borrar ex de la memoria RAM'. 🧠🗑️",
      "Le envías un 'pull request' para arreglar su vida amorosa. 📥💕",
      "Respiras profundo y te concentras en la próxima clase. 🧘‍♂️📚",
      "Ninguna de las anteriores."
    ],
    correctAnswers: [0, 1, 2, 3],
    trick: 4,
    input: false
  },
  {
    question: "¿Cuál es la diferencia entre un string y un char?",
    options: [
      "Un string guarda varias letras, un char solo una. 📚",
      "Un char es más rápido que un string.",
      "Un string es solo para números.",
      "No hay diferencia, ambos son iguales."
    ],
    correctAnswers: [0],
    input: false
  },
  {
    question: "¿Qué tipo de dato usarías para guardar una letra o símbolo?",
    options: [
      "Booleano (bool)",
      "Carácter (char)",
      "Cadena (string)",
      "Entero (int)"
    ],
    correctAnswers: [1],
    input: false
  },
  {
    question: "¿Cuál tipo de dato usarías para guardar un número con decimales?",
    options: [
      "Entero (int)",
      "Cadena (string)",
      "Flotante (float)",
      "Booleano (bool)"
    ],
    correctAnswers: [2],
    input: false
  },
  {
    question: "¿Qué es un dominio en Internet?",
    options: [
      "La dirección amigable que usas para encontrar una página web. 🌐",
      "Un tipo de cable de red súper rápido.",
      "Un programa para hacer memes.",
      "El nombre del servidor que usa tu computadora."
    ],
    correctAnswers: [0],
    input: false
  },
  {
    question: "¿Para qué sirve un hosting?",
    options: [
      "Para alojar tu página web y hacerla visible al mundo. 🏠💻",
      "Para guardar fotos de gatitos en línea.",
      "Para acelerar el WiFi en casa.",
      "Para programar videojuegos."
    ],
    correctAnswers: [0],
    input: false
  },
  {
    question: "¿Cuál de estas opciones es un ejemplo válido de un dominio?",
    options: [
      "www.tupagina.com",
      "192.168.0.256",
      "C:\\Usuarios\\Documentos",
      "https://esto-es-un-link"
    ],
    correctAnswers: [0],
    input: false
  },
  {
    question: "Responde con sinceridad: ¿Qué haces cuando un compañero expone mal pero todos lo aplauden 😂?",
    image: "images/img2.jpg",
    options: [
      "Aplaudo con más ganas para que termine rápido. 👏😬",
      "Finjo que entendí todo y asiento con la cabeza. 🤔👍",
      "Empiezo a pensar en el almuerzo. 🍕",
      "¡Le grito 'bravo' solo por compromiso! 🗣️"
    ],
    correctAnswers: "all",
    input: false,
    funnyMessages: [
      "¡Exacto! Ese aplauso fue más falso que 100 sin estudiar. 👏",
      "Así se sobrevive en grupo. 😅",
      "Todo por la paz académica. ✌️",
      "¡El show debe continuar! 🎭"
    ]
  },
  {
  question: "La mirada de las chicas cuando ven llegar al compañero inalcanzable, que tanto piensan😁?",
  image: "images/img3.png",
  options: [
    "Intentando hacer ping a su corazón, pero no responde. 💔📶",
    "Pertenece a otro sistema operativo, es decir, otro \"usuario\". 🖥️💔",
    "No hay conexion, ni responde a tus paquetes de amor. 📡💔",
    "No estás entre sus algoritmos, simplemente no existes en su código. 🤖❌"
  ],
  correctAnswers: "all", // todas válidas
  input: false,
  funnyMessages: [
    "Corazón encriptado, ni con la clave privada lo descifras. 🔐❤️",
    "¡No te preocupes! Más temprano que tarde tu firewall encontrará un nuevo puerto abierto. 😉🛡️",
    "A veces hasta el mejor servidor se cae, paciencia.",
    "Sigue enviando paquetes de amor, que uno llegará."
  ]
  },

  {
    question: "¿Qué materia dicta este profesor?",
    image: "images/img1.jpg",
    input: true,
    correctAnswers: ["*"]
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const imageContainer = document.getElementById("image-container");
const nextButton = document.getElementById("next-button");
const resultContainer = document.getElementById("result-container");
const finalScore = document.getElementById("final-score");

function showQuestion() {
  nextButton.disabled = true;
  const q = questions[currentQuestionIndex];

  questionContainer.innerHTML = `<h2>Pregunta ${currentQuestionIndex + 1} de ${questions.length}</h2><p>${q.question}</p>`;
  optionsContainer.innerHTML = "";
  imageContainer.innerHTML = "";

  if (q.image) {
    const img = document.createElement("img");
    img.src = q.image;
    img.alt = "Pregunta con imagen";
    img.classList.add("question-image");
    imageContainer.appendChild(img);
  }

  if (q.input) {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Escribe tu respuesta";
    input.id = "text-answer";
    input.addEventListener("input", () => {
      nextButton.disabled = input.value.trim() === "";
    });
    optionsContainer.appendChild(input);
  } else {
    q.options.forEach((option, idx) => {
      const btn = document.createElement("button");
      btn.textContent = option;
      btn.classList.add("option-button");
      btn.onclick = () => selectAnswer(idx);
      optionsContainer.appendChild(btn);
    });
  }
}

function selectAnswer(index) {
  const q = questions[currentQuestionIndex];

  if (q.correctAnswers === "all") {
    score++;
    const msgIndex = Math.floor(Math.random() * q.funnyMessages.length);
    Swal.fire("¡Correcto!", q.funnyMessages[msgIndex], "success");
  } else if (q.trick !== undefined && index === q.trick) {
    Swal.fire("😏 No te engañes", "Tú sabes que no es así.", "info");
  } else if (Array.isArray(q.correctAnswers) && q.correctAnswers.includes(index)) {
    score++;
    Swal.fire("¡Correcto!", "Esa era la actitud 😎", "success");
  } else {
    Swal.fire("Incorrecto", "Ups, no es la opción correcta", "error");
  }
  nextButton.disabled = false;
  disableOptionButtons();
}

function disableOptionButtons() {
  const buttons = document.querySelectorAll(".option-button");
  buttons.forEach(btn => btn.disabled = true);
}

nextButton.addEventListener("click", () => {
  const q = questions[currentQuestionIndex];

  if (q.input) {
    const userAnswer = document.getElementById("text-answer").value.trim();

    if (userAnswer === "") {
      Swal.fire("⚠️", "Por favor escribe una respuesta", "warning");
      return;
    }

    score++;

    if (q.image && q.question.toLowerCase().includes("profesor")) {
      Swal.fire("¡Correcto!", "Ojalá no te vistas así cuando seas profe 😅", "success");
    } else {
      Swal.fire("¡Gracias por tu respuesta!", "", "success");
    }
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
  nextButton.disabled = true;
});

function showResult() {
  document.getElementById("quiz-container").classList.add("hidden");
  resultContainer.classList.remove("hidden");
  finalScore.textContent = `Tu puntaje final es: ${score} / ${questions.length}`;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  document.getElementById("quiz-container").classList.remove("hidden");
  showQuestion();
}

showQuestion();
