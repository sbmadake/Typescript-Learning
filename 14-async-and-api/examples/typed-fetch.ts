export {};

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

async function getTodo(id: number): Promise<Todo> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  // The assertion describes the expected shape; it does not validate runtime JSON.
  return await response.json() as Todo;
}

// Run in an environment with fetch support and internet access.
// void getTodo(1).then(todo => console.log(todo.title));
