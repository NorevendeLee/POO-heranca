import { Animal } from './Animal';

export class Rato extends Animal {
  emitirSom(): string {
    return `🐭 ${this.getNome()} diz: Cui cui!`;
  }

  correr(): string {
    return `🐭💨 ${this.getNome()} está fugindo!`;
  }

  comerSemente(): string {
    return `🐭🥜 ${this.getNome()} está comendo sementes!`;
  }
}
