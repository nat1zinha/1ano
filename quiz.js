const quizData = [
  { pergunta: "Quando começamos a conversar?", opcoes: ["19/10", "19/09", "19/11", "10/09"], correta: "19/10" },
  { pergunta: "Quando nos beijamos pela primeira vez?", opcoes: ["03/03/2023", "03/06/2023", "06/03/2023", "02/03/2023"], correta: "03/03/2023" },
  { pergunta: "Quem falou 'eu te amo' primeiro?", opcoes: ["Nati", "Peu", "Os dois", "Não sei"], correta: "Não sei" },
  { pergunta: "Quem teve interesse primeiro?", opcoes: ["Ele", "Ela", "Os dois", "Não sei"], correta: "Ele" },
  { pergunta: "Qual foi nosso primeiro encontro de verdade?", opcoes: ["Cinema", "Piquenique", "Shopping", "Restaurante"], correta: "Piquenique" },
  { pergunta: "Vai me pedir em casamento?", opcoes: ["Sim", "Não", "Talvez", "Não sei"], correta: "Sim" },
  { pergunta: "Quando?", opcoes: ["O quanto antes", "Ano que vem", "Ainda não sei", "Nunca"], correta: "O quanto antes" }
];

let currentQuestion = 0;
let acertos = 0;

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function loadQuestion() {
  const quizDiv = document.getElementById('quiz');
  quizDiv.innerHTML = '';

  if(currentQuestion < quizData.length) {
    const q = quizData[currentQuestion];
    const perguntaEl = document.createElement('div');
    perguntaEl.classList.add('pergunta');
    perguntaEl.textContent = q.pergunta;
    quizDiv.appendChild(perguntaEl);

    const opcoesDiv = document.createElement('div');
    opcoesDiv.classList.add('opcoes');

    const opcoesEmbaralhadas = shuffleArray([...q.opcoes]);

    opcoesEmbaralhadas.forEach(op => {
      const btn = document.createElement('button');
      btn.textContent = op;
      btn.onclick = () => checkAnswer(btn, q.correta);
      opcoesDiv.appendChild(btn);
    });

    quizDiv.appendChild(opcoesDiv);
  } else {
    document.getElementById('quiz').innerHTML = '';
    document.getElementById('mensagem-final').textContent = `Parabéns! Você terminou o quiz e acertou ${acertos} de ${quizData.length} perguntas.`;
    document.getElementById('botoes-finais').style.display = 'flex';
  }
}

function checkAnswer(btn, correta) {
  if (btn.textContent === correta) {
    btn.classList.add('resposta-correta');
    acertos++;
  } else {
    btn.classList.add('resposta-errada');
  }

  const botoes = btn.parentElement.querySelectorAll('button');
  botoes.forEach(b => b.disabled = true);

  setTimeout(() => {
    currentQuestion++;
    loadQuestion();
  }, 1000);
}

loadQuestion();
