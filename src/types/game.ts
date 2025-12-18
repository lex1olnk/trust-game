// src/types/game.ts

export type Action = "truth" | "cheat";

export interface Strategy {
  id: string;
  label: string;
  moves: Action[]; // Массив ходов: ['truth', 'truth', 'cheat']
}

export interface Player {
  id: string;
  nickname: string;
  strategy: Strategy;
  totalScore: number;
  isReady: boolean;
}

export interface GameMatch {
  playerA: string;
  playerB: string;
  history: { a: Action; b: Action }[];
  scores: { a: number; b: number };
}
