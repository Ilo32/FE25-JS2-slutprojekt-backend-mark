import { Card } from '../types';
import { FileService } from './fileService';
import { v4 as uuidv4 } from 'uuid';

const FILENAME = 'cards.json';

export class CardService {
  static async getAll(): Promise<Card[]> {
    return FileService.readFile<Card>(FILENAME);
  }

  static async getById(id: string): Promise<Card | null> {
    const cards = await this.getAll();
    return cards.find(card => card.id === id) || null;
  }

  static async getByColumnId(columnId: string): Promise<Card[]> {
    const cards = await this.getAll();
    return cards.filter(card => card.columnId === columnId);
  }

  static async create(data: Omit<Card, 'id' | 'createdAt' | 'updatedAt'>): Promise<Card> {
    const cards = await this.getAll();
    const now = new Date().toISOString();
    const newCard: Card = {
      id: uuidv4(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    cards.push(newCard);
    await FileService.writeFile(FILENAME, cards);
    return newCard;
  }

  static async update(id: string, data: Partial<Omit<Card, 'id' | 'createdAt'>>): Promise<Card | null> {
    const cards = await this.getAll();
    const index = cards.findIndex(card => card.id === id);
    
    if (index === -1) return null;

    cards[index] = {
      ...cards[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await FileService.writeFile(FILENAME, cards);
    return cards[index];
  }

  static async delete(id: string): Promise<boolean> {
    const cards = await this.getAll();
    const index = cards.findIndex(card => card.id === id);
    
    if (index === -1) return false;

    cards.splice(index, 1);
    await FileService.writeFile(FILENAME, cards);
    return true;
  }
}
