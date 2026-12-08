import type { SQLiteDatabase } from "expo-sqlite";

export type Todos = {
  id: number;
  title: string;
  isCompleted: 0 | 1;
};

// READ
export async function getTodos(db: SQLiteDatabase) {
  return db.getAllAsync<Todos>(
    "SELECT * FROM todos ORDER BY id ASC"
  );
}

// CREATE
export async function createTodo(db: SQLiteDatabase, title: string) {
  return db.runAsync(
    "INSERT INTO todos (title) VALUES (?)",
    title
  );
}

// UPDATE
export async function updateTodo(
  db: SQLiteDatabase,
  id: number,
  isCompleted: 0 | 1
) {
  return db.runAsync(
    "UPDATE todos SET isCompleted = ? WHERE id = ?",
    isCompleted,
    id
  );
}

// DELETE
export async function deleteTodo(db: SQLiteDatabase, id: number) {
  return db.runAsync(
    "DELETE FROM todos WHERE id = ?",
    id
  );
}
