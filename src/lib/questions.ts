import type { Question } from "../types";

export const questions: Question[] = [
  {
    id: 1,
    hexKey: "grass-2",
    image: "src/assets/cards/grass.jpg",
    question: "Какое животное чаще всего обитает на лугах и пастбищах?",
    options: ["Корова", "Пингвин", "Верблюд"],
    correctAnswer: "Корова",
  },
  {
    id: 2,
    hexKey: "sand-2",
    image: "src/assets/cards/desert.jpg",
    question: "Что важнее всего для выживания в пустыне?",
    options: ["Вода", "Тёплая куртка", "Лыжи"],
    correctAnswer: "Вода",
  },
  {
    id: 3,
    hexKey: "ground-2",
    image: "src/assets/cards/graden-beds.jpg",
    question: "Что лучше всего растёт на плодородной земле?",
    options: ["Мох тундры", "Пшеница", "Кактус"],
    correctAnswer: "Пшеница",
  },
];