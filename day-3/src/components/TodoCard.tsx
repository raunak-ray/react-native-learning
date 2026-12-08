import { Todos } from "@/lib/db.repository";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  todo: Todos;
  onToggle: () => void;
  onDelete: () => void;
};

export default function TodoCard({ todo, onToggle, onDelete }: Props) {
  const isTodoCompleted = todo.isCompleted === 1;

  return (
    <View style={styles.container}>
      {/* Checkbox */}
      <Pressable
        onPress={onToggle}
        style={[styles.checkbox, isTodoCompleted && styles.checkboxChecked]}
      >
        {isTodoCompleted && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      {/* Todo Details */}
      <Pressable style={styles.content} onPress={onToggle}>
        <Text style={[styles.title, isTodoCompleted && styles.titleChecked]}>
          {todo.title}
        </Text>

        <Text
          style={[styles.subtitle, isTodoCompleted && styles.completedText]}
        >
          {isTodoCompleted ? "Completed" : "Pending"}
        </Text>
      </Pressable>

      {/* Delete */}
      <Pressable onPress={onDelete} hitSlop={10}>
        <Text style={styles.deleteButton}>×</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  checkbox: {
    width: 23,
    height: 23,
    borderWidth: 1.5,
    borderColor: "#A3A3A3",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxChecked: {
    backgroundColor: "#171717",
    borderColor: "#171717",
  },

  checkmark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  content: {
    flex: 1,
    gap: 4,
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#171717",
  },

  titleChecked: {
    textDecorationLine: "line-through",
    color: "#A3A3A3",
    textDecorationStyle: "solid",
  },

  subtitle: {
    fontSize: 12,
    color: "#737373",
  },

  completedText: {
    color: "#A3A3A3",
  },

  deleteButton: {
    fontSize: 24,
    color: "#A3A3A3",
    fontWeight: "400",
    paddingHorizontal: 4,
  },
});
