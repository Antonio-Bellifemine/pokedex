import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Details() {
  const params = useLocalSearchParams<{
    name: string;
    type?: string;
    color?: string; // ← explicitly string (not string[])
  }>();

  const pokemonName = params.name || "Unknown";
  const bgColor = params.color || "#A8A77A50"; // fallback to normal + opacity
  useEffect(() => {
    console.log("Details params changed:", params.name);
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          title: pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1),
        }}
      />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1, // helps fill the screen if content is short
          padding: 16,
          backgroundColor: bgColor, // the passed semi-transparent type color
          gap: 16,
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            borderRadius: 20,
            padding: 24,
            width: "100%",
            maxWidth: 400,
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.2,
            shadowRadius: 10,
            elevation: 8,
            marginTop: 20,
          }}
        >
          <Text>{params.name}</Text>
          <Text>More coming soon!</Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#555",
  },
});
