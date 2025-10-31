import { PrismaClient } from "@prisma/client";
import addTodo from "./actions/addTodo";
import deleteTodo from "./actions/deleteTodo";
const prisma = new PrismaClient();

// fallback mock data
const fallbackTodos = [
  { id: 1, title: "🧩 Mock Todo — database offline" },
  { id: 2, title: "💡 Tailwind edit safe reload" },
  { id: 3, title: "⚙️ Supabase sleeping — using fallback" },
];

export default async function Home() {
  let todos = [];

  try {
    todos = await prisma.todo.findMany();
  } catch (error) {
    console.error(
      "⚠️ Database unreachable, using fallback todos:",
      error.message
    );
    todos = fallbackTodos;
  }

  return (
    <main className="container mx-auto px-20 py-2 bg-amber-50">
      <h1 classname="text-2xl fond-bold text-center my-6">Todo List</h1>
      <form action={addTodo} classname="">
        <input
          name="title"
          type="text"
          placeholder="Add a New Todo"
          className="shadow appearance-none border rounded py-2 px-3 text-grey-darker mb-4 text-black"
        />
        {/* Comment DATABASE_URL="postgresql://postgres.momfszokofcyjcnobrdj:Kasmo@143@aws-1-us-east-1.pooler.supabase.com:5432/postgres" */}
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700  text-white font-bold py-2 px-3 rounded ml-2"
        >
          Add Todo
        </button>
      </form>

      <ul className="container bg-amber-700 ">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded shadow my-2"
          >
            <span className="text-lg text-black">{todo.title}</span>
            <form action={deleteTodo}>
              <input type="hidden" name="id" value={todo.id} />
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded"
              >
                Delete
              </button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
