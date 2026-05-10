export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  description?: string;
}

export interface ListTodosFilter {
  completed?: boolean;
}

export interface CreateTodoInput {
  title: string;
  description?: string;
}

const todos: Todo[] = [];

export function clearTodos(): void {
  todos.length = 0;
}

export function listTodos(filter?: ListTodosFilter): Todo[] {
  if (filter?.completed !== undefined) {
    return todos.filter((t) => t.completed === filter.completed);
  }
  return todos;
}

function findById(id: string): Todo {
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    throw new Error("待办不存在");
  }
  return todo;
}

export function getTodo(id: string): Todo {
  return findById(id);
}

export interface UpdateTodoInput {
  title?: string;
  completed?: boolean;
  description?: string;
}

export function updateTodo(id: string, updates: UpdateTodoInput): Todo {
  const todo = findById(id);
  if (updates.title !== undefined && !updates.title.trim()) {
    throw new Error("标题不能为空");
  }
  Object.assign(todo, updates);
  return todo;
}

export function deleteTodo(id: string): true {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error("待办不存在");
  }
  todos.splice(index, 1);
  return true;
}

export function createTodo(input: CreateTodoInput): Todo {
  if (!input.title.trim()) {
    throw new Error("标题不能为空");
  }
  const todo: Todo = {
    id: crypto.randomUUID(),
    title: input.title,
    completed: false,
    description: input.description,
  };
  todos.push(todo);
  return todo;
}
