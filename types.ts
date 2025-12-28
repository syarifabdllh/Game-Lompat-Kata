export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
}

export enum Category {
  BENDA = 'BENDA', // Noun
  KERJA = 'KERJA', // Verb
  SIFAT = 'SIFAT', // Adjective
  ACAK = 'ACAK',   // Random
}

export interface WordItem {
  id: string;
  indonesian: string;
  malay: string;
  audioFile: string; // The filename of the Malay audio
  image: string;     // URL/Path to the image representation of the word
  category: Category;
}

export interface GameStats {
  score: number;
  wordsLearned: WordItem[];
}