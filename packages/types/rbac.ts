export interface Role {
  id: number;
  name: string;
}

export interface User {
  id: number;
  email: string;
  roles: Role[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: number;
  userId: number;
  token: string;
  createdAt: Date;
  updatedAt: Date;
}
