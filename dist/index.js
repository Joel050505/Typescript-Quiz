"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
const quiz = [
    { question: "Vad heter våran kung?", answer: "Erik" },
    { question: "Vad heter våran drottning?", answer: "Sylvia" },
    { question: "Vad heter våran prins?", answer: "Olof" },
    { question: "Vad heter våran prinsessa?", answer: "Madeleine" },
];
async function Main() {
    // Skapa ett readline-interface
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    function ask(rl, prompt) {
        return new Promise((resolve) => rl.question(prompt + " ", resolve));
    }
    for (const question of quiz) {
        const answer = await ask(rl, question.question);
        if (question.answer.toLocaleLowerCase() === "help") {
            console.log(question.answer);
        }
        else {
            if (answer.toLowerCase() === question.answer.toLowerCase()) {
                score += 1;
                correctAnswers++;
                console.log("Korrekt!", score);
            }
            else {
                console.log("Fel");
                score--;
                wrongAnswers++;
            }
        }
    }
    console.log("your total score was " + score);
    console.log("Amount of correct answers was " + correctAnswers);
    console.log("Amount of wrong answers was " + wrongAnswers);
    rl.close();
}
Main();
