import { Column } from '../types';
import { FileService } from './fileService';
import { v4 as uuidv4 } from 'uuid';

const FILENAME = 'columns.json';

export class ColumnService {
  static async getAll(): Promise<Column[]> {
    return FileService.readFile<Column>(FILENAME);
  }

  static async getById(id: string): Promise<Column | null> {
    const columns = await this.getAll();
    return columns.find(column => column.id === id) || null;
  }

  static async create(data: Omit<Column, 'id' | 'createdAt' | 'updatedAt'>): Promise<Column> {
    const columns = await this.getAll();
    const now = new Date().toISOString();
    const newColumn: Column = {
      id: uuidv4(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    columns.push(newColumn);
    await FileService.writeFile(FILENAME, columns);
    return newColumn;
  }

  static async update(id: string, data: Partial<Omit<Column, 'id' | 'createdAt'>>): Promise<Column | null> {
    const columns = await this.getAll();
    const index = columns.findIndex(column => column.id === id);
    
    if (index === -1) return null;

    columns[index] = {
      ...columns[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await FileService.writeFile(FILENAME, columns);
    return columns[index];
  }

  static async delete(id: string): Promise<boolean> {
    const columns = await this.getAll();
    const index = columns.findIndex(column => column.id === id);
    
    if (index === -1) return false;

    columns.splice(index, 1);
    await FileService.writeFile(FILENAME, columns);
    return true;
  }
}
