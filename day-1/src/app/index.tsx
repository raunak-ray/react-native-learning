import { useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Image } from "expo-image";

const DATA = [
  { key: "item_1", label: "Item 1" },
  { key: "item_2", label: "Item 2" },
  { key: "item_3", label: "Item 3" },
  { key: "item_4", label: "Item 4" },
  { key: "item_5", label: "Item 5" },
  { key: "item_6", label: "Item 6" },
  { key: "item_7", label: "Item 7" },
  { key: "item_8", label: "Item 8" },
  { key: "item_9", label: "Item 9" },
  { key: "item_10", label: "Item 10" },
  { key: "item_11", label: "Item 11" },
  { key: "item_12", label: "Item 12" },
  { key: "item_13", label: "Item 13" },
  { key: "item_14", label: "Item 14" },
  { key: "item_15", label: "Item 15" },
  { key: "item_16", label: "Item 16" },
  { key: "item_17", label: "Item 17" },
  { key: "item_18", label: "Item 18" },
  { key: "item_19", label: "Item 19" },
  { key: "item_20", label: "Item 20" },
];

export default function Index() {
  const [text, setText] = useState<string>("");

  return (
    <View
      style={{
        padding: 8,
        rowGap: 4,
      }}
    >
      <Text>This is a text component</Text>

      <TextInput
        placeholder="Enter your text"
        value={text}
        onChangeText={(newText) => setText(newText)}
        style={{
          borderWidth: 1,
          borderColor: "gray",
          padding: 4,
          marginVertical: 10,
        }}
      />

      {text && (
        <Text style={{ fontSize: 24 }}>
          {text
            .split(" ")
            .map((word) => word && "🍕")
            .join(" ")}
        </Text>
      )}

      <Text
        style={{
          fontSize: 16,
          fontWeight: "bold",
        }}
      >
        Please Scroll Me
      </Text>

      <ScrollView
        style={{
          height: 200,
          backgroundColor: "white",
          padding: 8,
          borderRadius: 8,
          borderWidth: 0.5,
          borderColor: "gray",
          rowGap: 4,
        }}
        contentInset={{ bottom: 100 }}
      >
        {[...Array(10)].map((_, idx) => (
          <Text key={idx} style={{ marginBottom: 5 }}>
            Item #{idx + 1}
          </Text>
        ))}
      </ScrollView>

      <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 6 }}>
        Flat list
      </Text>
      <FlatList
        data={DATA}
        style={{
          height: 200,
          backgroundColor: "white",
          paddingHorizontal: 8,
          borderRadius: 8,
          borderWidth: 0.5,
          borderColor: "gray",
        }}
        keyExtractor={(item) => item.key}
        renderItem={(item) => (
          <Text style={{ marginBottom: 8 }}>{item.item.label}</Text>
        )}
      />

      <Image
        // style={styles.tinyLogo}
        source={{
          uri: "https://reactnative.dev/img/tiny_logo.png",
        }}
        style={{
          width: 50,
          height: 50,
          aspectRatio: 1,
          marginTop: 8,
        }}
      />

      <Pressable
        style={{
          backgroundColor: "black",
          // flex: 1,
          padding: 8,
          borderRadius: 8,
        }}
        onPress={() => Alert.alert("Button is pressed")}
        onLongPress={() => Alert.alert("Button is long pressed")}
      >
        <Text
          style={{ color: "white", textAlign: "center", fontWeight: "bold" }}
        >
          Press Me
        </Text>
      </Pressable>
    </View>
  );
}
