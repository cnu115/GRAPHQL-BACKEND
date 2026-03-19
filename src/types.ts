export interface User{
    id: string;
    name: string;
    email: string;
    age?: number
}

export interface Context {
  token: string;
  currentUser?: User;    // populated after auth check
}

export interface CreateUserInput {
  name: string;
  email: string;
  age?: number;
}