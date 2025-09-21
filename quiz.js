  const quizData = [
      {
        question: "JavaScript ka short name kya hai?",
        options: ["JS", "JSS", "JAVA", "SCRIPT"],
        correct: 0
      },
      {
        question: "HTML ka full form kya hai?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink Text Makeup Language", "None"],
        correct: 0
      },
      {
        question: "CSS kis ke liye use hoti hai?",
        options: ["Design", "Database", "Server", "None"],
        correct: 0
      }
    ];

    let currentQ = 0;
    let score = 0;
    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");
    const nextBtn = document.getElementById("nextBtn");
    const resultEl = document.getElementById("result");

    function loadQuestion() {
      const q = quizData[currentQ];
      questionEl.textContent = q.question;
      optionsEl.innerHTML = "";
      q.options.forEach((opt, i) => {
        const label = document.createElement("label");
        label.innerHTML = `<input type="radio" name="option" value="${i}"> ${opt}`;
        optionsEl.appendChild(label);
      });
      nextBtn.disabled = true;

      document.querySelectorAll('input[name="option"]').forEach(input => {
        input.addEventListener("change", () => {
          nextBtn.disabled = false;
        });
      });
    }

    nextBtn.addEventListener("click", () => {
      const selected = document.querySelector('input[name="option"]:checked');
      if (selected && parseInt(selected.value) === quizData[currentQ].correct) {
        score++;
      }
      currentQ++;
      if (currentQ < quizData.length) {
        loadQuestion();
      } else {
        showResult();
      }
    });

    function showResult() {
      questionEl.style.display = "none";
      optionsEl.style.display = "none";
      nextBtn.style.display = "none";
      resultEl.style.display = "block";
      resultEl.textContent = `Aapka Score: ${score} / ${quizData.length}`;
    }

    loadQuestion();
