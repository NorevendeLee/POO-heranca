import { Animal } from './Animal';

export class Cachorro extends Animal {
  emitirSom(): string {
    return `🐶 ${this.getNome()} diz: Au au!`;
  }

  correr(): string {
    return `🐾 ${this.getNome()} está correndo!`;
  }
}
