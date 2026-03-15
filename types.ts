export interface Card {
  id: string;
  title: string;
  description: string;
  priority: string;
  columnId: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface Column {
  id: string;
  name: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}
