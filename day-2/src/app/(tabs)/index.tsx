import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Home Page</Text>
      <Link href={"/details"} style={styles.link}>
        Go to Details
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    rowGap: 4,
  },
  link: {
    backgroundColor: "#b0c4de",
    color: "white",
    padding: 8,
    borderRadius: 8
  },
});
