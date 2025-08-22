import readline from "node:readline";
import type { Interface } from "node:readline"; // Här importeras bara typer

// const rl: Interface = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// rl.question("Vad heter du? ", (answer) => {
//   console.log("Hej " + answer);
//   rl.close(); // Stänger readline-gränssnittet efter att användaren svarat
// });

// Fråga användaren och returnera svaret som Promise<string>

interface Question {
  question: string;
  answer: string;
}

let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;

const quiz: Question[] = [
  { question: "Vad heter våran kung?", answer: "Erik" },
  { question: "Vad heter våran drottning?", answer: "Sylvia" },
  { question: "Vad heter våran prins?", answer: "Olof" },
  { question: "Vad heter våran prinsessa?", answer: "Madeleine" },
];

async function Main() {
  // Skapa ett readline-interface
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  function ask(rl: readline.Interface, prompt: string): Promise<string> {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
  }

  for (const question of quiz) {
    const answer = await ask(rl, question.question);
    if (answer.toLowerCase() === question.answer.toLowerCase()) {
      score += 1;
      correctAnswers++;
      console.log("Korrekt!", score);
    } else {
      console.log("Fel");
      score--;
      wrongAnswers++;
    }
  }
  console.log("your total score was " + score);
  console.log("Amount of correct answers was " + correctAnswers);
  console.log("Amount of wrong answers was " + wrongAnswers);

  rl.close();
}

Main();
