export interface Trophy {
  id: number;
  name: string;
}

export enum BookGenre {
  ALCHEMY = 'ALCHEMY',
  BESTIARY = 'BESTIARY',
  CLOSE_COMBAT = 'CLOSE_COMBAT',
  SWORD_PLAY = 'SWORD_PLAY'
}

export interface Book {
  id: number;
  title: string;
  pages: number;
  genre: BookGenre;
}

export interface Witcher {
  id: number;
  name: string;
  xpPoints: number;
  readBooks: Book[];
  trophies: Trophy[];
}

export interface LoginCredentials {
  name: string;
  password?: string;
}