export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  finishDate: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  birthdate: string;

}

