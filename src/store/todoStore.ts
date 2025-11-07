import { create } from "zustand";

export interface TodoItem {
  id: string;
  text: string;
  createdBy: string;
  completed: boolean;
  createdAt: string;
}

export interface TodoStore {
  todos: TodoItem[];
  addTodo: (text: string, createdBy: string) => void;
  editTodo: (id: string, text: string) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
}

const generateId = (): string => Math.random().toString(36).substr(2, 9);

const getFormattedTime = (): string => {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const initialTodos: TodoItem[] = [
  {
    id: generateId(),
    createdBy: "John Wick",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco",
    createdAt: getFormattedTime(),
    completed: true,
  },
  {
    id: generateId(),
    createdBy: "John Wick",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco",
    createdAt: getFormattedTime(),
    completed: false,
  },
  {
    id: generateId(),
    createdBy: "John Wick",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco",
    createdAt: getFormattedTime(),
    completed: false,
  },
];

export const useTodoStore = create<TodoStore>((set) => ({
  todos: initialTodos,

  addTodo: (text: string, createdBy: string) =>
    set((state) => ({
      ...state,
      todos: [
        ...state.todos,
        {
          id: generateId(),
          text,
          createdBy,
          completed: false,
          createdAt: getFormattedTime(),
        },
      ],
    })),

  editTodo: (id: string, text: string) =>
    set((state) => ({
      ...state,
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, text } : todo
      ),
    })),

  deleteTodo: (id: string) =>
    set((state) => ({
      ...state,
      todos: state.todos.filter((todo) => todo.id !== id),
    })),

    toggleTodo: (id: string) =>
      set((state) => ({
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ),
      })),
}));
