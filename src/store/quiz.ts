// store/quiz.ts
// Guarda las respuestas del quiz mientras el usuario navega entre pasos

export type QuizAnswers = {
  feeling: string | null;
  situation: string | null;
  goal: string | null;
};

const answers: QuizAnswers = {
  feeling: null,
  situation: null,
  goal: null,
};

export function setAnswer(key: keyof QuizAnswers, value: string) {
  answers[key] = value;
}

export function getAnswers(): QuizAnswers {
    // Retorna una copia de las respuestas para evitar mutaciones externas
  return { ...answers };
}

export function resetAnswers() {
  answers.feeling = null;
  answers.situation = null;
  answers.goal = null;
}