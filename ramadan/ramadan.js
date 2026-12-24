(function () {
  "use strict";

  var ageButtons = Array.from(document.querySelectorAll("[data-age-pick]"));
  function setAge(age) {
    document.documentElement.setAttribute("data-reading-level", age);
    ageButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.agePick === age));
    });
    document.querySelectorAll(".lesson-summary").forEach(function (paragraph) {
      paragraph.textContent = paragraph.dataset[age] || paragraph.dataset.young;
    });
  }
  ageButtons.forEach(function (button) {
    button.addEventListener("click", function () { setAge(button.dataset.agePick); });
  });
  setAge("young");

  var filters = Array.from(document.querySelectorAll("[data-filter]"));
  var lessons = Array.from(document.querySelectorAll(".lesson-card"));
  var emptyState = document.getElementById("filter-empty");
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      filters.forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      var shown = 0;
      lessons.forEach(function (card) {
        var visible = filter === "all" || card.dataset.topic === filter;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      emptyState.hidden = shown !== 0;
    });
  });

  var contrastButton = document.getElementById("contrast-toggle");
  contrastButton.addEventListener("click", function () {
    var active = document.body.classList.toggle("high-contrast");
    contrastButton.setAttribute("aria-pressed", String(active));
  });
  var textButton = document.getElementById("text-toggle");
  textButton.addEventListener("click", function () {
    var active = document.body.classList.toggle("large-type");
    textButton.setAttribute("aria-pressed", String(active));
  });

  var challenges = [
    {
      question: "Your friend is fasting and lunch is happening. What could you do?",
      answers: [
        "Tell them they must eat.",
        "Ask if they'd like to sit with you, and respect their answer.",
        "Ask them to explain their religion to everyone."
      ],
      best: 1,
      feedback: [
        "That could make your friend uncomfortable. Don't pressure someone to eat or fast.",
        "Good thinking. Offer company, then let your friend choose. A person does not have to explain their faith.",
        "One friend should not have to speak for a whole religion. Ask privately and gently if they want to share."
      ]
    },
    {
      question: "You visit a mosque with your family. What is a thoughtful first move?",
      answers: [
        "Follow the signs and ask your host where guests should go.",
        "Walk into every room to look around.",
        "Take a photo of people praying without asking."
      ],
      best: 0,
      feedback: [
        "Yes. Mosque customs can vary, so follow local guidance and ask your host.",
        "A mosque is a place of worship and community. Stay with your host and only enter areas visitors are welcome to see.",
        "People deserve privacy while they worship. Ask before taking or sharing photos."
      ]
    },
    {
      question: "Your classmate says their family celebrates Eid. What could you say?",
      answers: [
        "Ask kindly what Eid means to them, if they'd like to tell you.",
        "Tell them every Muslim family celebrates in the same way.",
        "Say you can't learn about it because you have a different faith."
      ],
      best: 0,
      feedback: [
        "That's a warm invitation. Your classmate can choose what to share, and their family may have its own traditions.",
        "Muslim families are diverse. One person's story cannot describe everyone.",
        "People can learn about one another while keeping their own beliefs. Curiosity can build a bridge."
      ]
    }
  ];
  var challengeIndex = 0;
  var quizQuestion = document.getElementById("quiz-question");
  var quizOptions = document.getElementById("quiz-options");
  var quizFeedback = document.getElementById("quiz-feedback");
  var quizCount = document.getElementById("quiz-count");
  var quizNext = document.getElementById("quiz-next");

  function showChallenge() {
    var item = challenges[challengeIndex];
    quizCount.textContent = "Challenge " + (challengeIndex + 1) + " of " + challenges.length;
    quizQuestion.textContent = item.question;
    quizFeedback.textContent = "";
    quizNext.hidden = true;
    quizNext.textContent = challengeIndex === challenges.length - 1 ? "Play again ↻" : "Next moment →";
    quizOptions.innerHTML = "";
    item.answers.forEach(function (answer, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.answer = String(index);
      button.textContent = answer;
      button.addEventListener("click", function () {
        Array.from(quizOptions.querySelectorAll("button")).forEach(function (option) {
          option.disabled = true;
        });
        button.classList.add(index === item.best ? "correct" : "needs-thought");
        quizFeedback.textContent = item.feedback[index];
        quizNext.hidden = false;
        quizNext.focus();
      });
      quizOptions.appendChild(button);
    });
  }
  quizNext.addEventListener("click", function () {
    challengeIndex = challengeIndex === challenges.length - 1 ? 0 : challengeIndex + 1;
    showChallenge();
  });
  showChallenge();

  var dayContent = {
    before: {
      label: "A little before sunrise",
      heading: "Suhoor",
      copy: "Some people who are fasting wake before dawn to eat and drink. This early meal is called suhoor. Others may follow a different routine.",
      icon: "🌙"
    },
    day: {
      label: "While the sun is up",
      heading: "A day with care",
      copy: "A fasting person does not eat or drink during daylight hours. They may work, learn, pray, and show patience. Children do not have to fast, and people with exemptions follow their own guidance.",
      icon: "☀️"
    },
    sunset: {
      label: "After sunset",
      heading: "Iftar",
      copy: "Iftar is the meal that breaks a fast. Some people start with dates and water, then share a meal. Families may keep different traditions.",
      icon: "🍽️"
    },
    night: {
      label: "After the meal",
      heading: "Prayer and people",
      copy: "Some people pray, read the Qur'an, visit loved ones, or rest. A Ramadan night can look different from one home to another.",
      icon: "✨"
    }
  };
  var stopButtons = Array.from(document.querySelectorAll(".day-stop"));
  var panel = document.getElementById("day-panel");
  function showDayStop(button) {
    var item = dayContent[button.dataset.stop];
    stopButtons.forEach(function (stop) {
      stop.setAttribute("aria-selected", String(stop === button));
    });
    panel.setAttribute("aria-labelledby", button.id);
    document.querySelector(".day-illustration").textContent = item.icon;
    document.getElementById("day-kicker").textContent = item.label;
    document.getElementById("day-heading").textContent = item.heading;
    document.getElementById("day-copy").textContent = item.copy;
  }
  stopButtons.forEach(function (button, index) {
    button.addEventListener("click", function () { showDayStop(button); });
    button.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowDown" && event.key !== "ArrowLeft" && event.key !== "ArrowUp") return;
      event.preventDefault();
      var direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      var next = stopButtons[(index + direction + stopButtons.length) % stopButtons.length];
      next.focus();
      showDayStop(next);
    });
  });

  document.querySelectorAll(".word-card").forEach(function (button) {
    button.addEventListener("click", function () {
      var answer = button.querySelector(".word-answer");
      var hint = button.querySelector(".word-hint");
      var open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      answer.hidden = !open;
      hint.hidden = open;
    });
  });

  var reviewItems = [
    {
      question: "What does halal mean?",
      answers: ["A special Ramadan meal", "Something permitted in Islam", "A kind of prayer rug"],
      best: 1,
      note: "Halal means permitted in Islam. Food is one place you may hear the word."
    },
    {
      question: "What is dua?",
      answers: ["A personal prayer or request to God", "A mosque's tall tower", "A meal before dawn"],
      best: 0,
      note: "Dua is personal supplication. It is different from the set prayers of Salah."
    },
    {
      question: "Do all Muslim families celebrate Eid in the same way?",
      answers: ["Yes, every detail is the same", "No, families and cultures can have different traditions", "Only children celebrate"],
      best: 1,
      note: "Muslim families share a faith and can still have different languages, customs, and routines."
    },
    {
      question: "What is the Qur'an?",
      answers: ["A Muslim holy book", "A name for the Ramadan evening meal", "A type of mosque"],
      best: 0,
      note: "Muslims believe the Qur'an is God's message revealed to Prophet Muhammad."
    }
  ];
  var reviewIndex = 0;
  var reviewQuestion = document.getElementById("remember-question");
  var reviewOptions = document.getElementById("remember-options");
  var reviewFeedback = document.getElementById("remember-feedback");
  var reviewNext = document.getElementById("remember-next");
  function showReview() {
    var item = reviewItems[reviewIndex];
    reviewQuestion.textContent = item.question;
    reviewFeedback.textContent = "";
    reviewNext.hidden = true;
    reviewOptions.innerHTML = "";
    item.answers.forEach(function (answer, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.memory = String(index);
      button.textContent = answer;
      button.addEventListener("click", function () {
        Array.from(reviewOptions.querySelectorAll("button")).forEach(function (option) {
          option.disabled = true;
        });
        button.classList.add(index === item.best ? "correct" : "needs-thought");
        reviewFeedback.textContent = item.note;
        reviewNext.hidden = false;
        reviewNext.focus();
      });
      reviewOptions.appendChild(button);
    });
  }
  reviewNext.addEventListener("click", function () {
    reviewIndex = (reviewIndex + 1) % reviewItems.length;
    showReview();
  });
  showReview();
})();
