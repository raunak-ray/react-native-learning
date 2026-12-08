import { Stack } from "expo-router";
import { SQLiteDatabase, SQLiteProvider } from "expo-sqlite";

async function initializeDb(db: SQLiteDatabase) {
  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      isCompleted INTEGER NOT NULL DEFAULT 0
        CHECK (isCompleted in (0, 1))
    )`,
  );

  console.log(`The database migration completed`);
}

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="app.db" onInit={initializeDb}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ headerShown: false, statusBarStyle: "dark" }}
        />
      </Stack>
    </SQLiteProvider>
  );
}
