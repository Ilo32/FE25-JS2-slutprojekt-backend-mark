import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), './data');

export class FileService {
  static async readFile<T>(filename: string): Promise<T[]> {
    try {
      const filepath = path.join(DATA_DIR, filename);
      const data = await fs.readFile(filepath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error reading ${filename}:`, error);
      return [];
    }
  }

  static async writeFile<T>(filename: string, data: T[]): Promise<void> {
    try {
      const filepath = path.join(DATA_DIR, filename);
      await fs.writeFile(filepath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
      console.error(`Error writing to ${filename}:`, error);
      throw error;
    }
  }
}
