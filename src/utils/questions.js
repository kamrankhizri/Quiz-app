export function generateQuizzes(count = 20) {
  const sampleQuestions = [
    {
      text: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Venus", "Jupiter"],
      answer: "Mars",
    },
    {
      text: "What is the square root of 144?",
      options: ["10", "12", "14", "16"],
      answer: "12",
    },
    {
      text: "Who wrote 'Hamlet'?",
      options: ["Shakespeare", "Dickens", "Hemingway", "Tolkien"],
      answer: "Shakespeare",
    },
    {
      text: "Which is the hardest natural substance?",
      options: ["Gold", "Iron", "Diamond", "Silver"],
      answer: "Diamond",
    },
    {
      question: "What is the capital of France?",
      options: ["Paris", "London", "Berlin", "Madrid"],
      correct: "Paris",
    },
    {
      question: "Who developed the theory of relativity?",
      options: ["Newton", "Einstein", "Tesla", "Edison"],
      correct: "Einstein",
    },
    {
      question: "Which gas do plants release during photosynthesis?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      correct: "Oxygen",
    },
    {
      question: "Who Create Python",
      options:["Wahab","Qammar","Kamran","Wahab And Qammar"],
      correct:"Wahab"
    },
  ];

  let quizzes = [];
  for (let i = 0; i < count; i++) {
    quizzes.push(sampleQuestions[i % sampleQuestions.length]);
  }
  return quizzes;
}
