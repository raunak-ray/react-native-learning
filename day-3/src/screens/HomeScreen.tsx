
import { useSQLiteContext } from "expo-sqlite";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  Todos,
} from "@/lib/db.repository";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useEffect, useState } from "react";
import TodoCard from "@/components/TodoCard";

export default function HomeScreen() {
  const db = useSQLiteContext();

  const [todos, setTodos] = useState<Todos[]>([]);
  const [input, setInput] = useState<string>("");

  async function loadTodos() {
    const result = await getTodos(db);
    setTodos(result);
  }

  async function addTodo() {
    const title = input.trim();

    if (!title) return;

    await createTodo(db, title);
    setInput("");
    await loadTodos();
  }

  async function toggleTodo(id: number) {
    const todo = todos.find((item) => item.id === id);
    if (!todo) return;

    await updateTodo(db, id, todo.isCompleted ? 0 : 1);
    await loadTodos();
  }

  async function removeTodo(id: number) {
    await deleteTodo(db, id);
    await loadTodos();
  }

  useEffect(() => {
    loadTodos();
  }, []);

  const completedCount = todos.filter(
    (todo) => todo.isCompleted
  ).length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>My Todos</Text>
        <Text style={styles.subtitle}>
          Organize your day, one task at a time.
        </Text>
      </View>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter a new task..."
          placeholderTextColor="#999"
          value={input}
          onChangeText={setInput}
          style={styles.input}
          onSubmitEditing={addTodo}
          returnKeyType="done"
          autoFocus={false}
          submitBehavior="blurAndSubmit"
        />

        <Pressable
          style={styles.button}
          onPress={addTodo}
        >
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>

      {/* List Header */}
      <View style={styles.listHeader}>
        <View>
          <Text style={styles.listTitle}>Your Tasks</Text>
          <Text style={styles.taskCount}>
            {completedCount} of {todos.length} completed
          </Text>
        </View>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {todos.length}
          </Text>
        </View>
      </View>

      {/* Todo List */}
      <FlatList
        data={todos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TodoCard
            todo={item}
            onToggle={() => toggleTodo(item.id)}
            onDelete={() => removeTodo(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              No todos yet
            </Text>
            <Text style={styles.emptySubtitle}>
              Add your first task to get started.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  header: {
    marginBottom: 24,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#171717",
  },

  subtitle: {
    fontSize: 14,
    color: "#737373",
    marginTop: 5,
  },

  inputContainer: {
    flexDirection: "row",
    gap: 10,
  },

  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#171717",
  },

  button: {
    backgroundColor: "#171717",
    borderRadius: 10,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 28,
    marginBottom: 4,
  },

  listTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171717",
  },

  taskCount: {
    fontSize: 12,
    color: "#737373",
    marginTop: 4,
  },

  countBadge: {
    backgroundColor: "#E5E7EB",
    borderRadius: 8,
    minWidth: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },

  countText: {
    color: "#171717",
    fontSize: 13,
    fontWeight: "700",
  },

  listContent: {
    paddingTop: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },

  separator: {
    height: 10,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#171717",
  },

  emptySubtitle: {
    fontSize: 13,
    color: "#737373",
    marginTop: 6,
  },
});
