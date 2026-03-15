import { User } from '../types';
import { FileService } from './fileService';
import { v4 as uuidv4 } from 'uuid';

const FILENAME = 'users.json';

export class UserService {
  static async getAll(): Promise<User[]> {
    return FileService.readFile<User>(FILENAME);
  }

  static async getById(id: string): Promise<User | null> {
    const users = await this.getAll();
    return users.find(user => user.id === id) || null;
  }

  static async create(data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const users = await this.getAll();
    const now = new Date().toISOString();
    const newUser: User = {
      id: uuidv4(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    users.push(newUser);
    await FileService.writeFile(FILENAME, users);
    return newUser;
  }

  static async update(id: string, data: Partial<Omit<User, 'id' | 'createdAt'>>): Promise<User | null> {
    const users = await this.getAll();
    const index = users.findIndex(user => user.id === id);
    
    if (index === -1) return null;

    users[index] = {
      ...users[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    await FileService.writeFile(FILENAME, users);
    return users[index];
  }

  static async delete(id: string): Promise<boolean> {
    const users = await this.getAll();
    const index = users.findIndex(user => user.id === id);
    
    if (index === -1) return false;

    users.splice(index, 1);
    await FileService.writeFile(FILENAME, users);
    return true;
  }
}
