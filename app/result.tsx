import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ResultScreen() {
  const { text } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detected Text</Text>

      <ScrollView style={styles.textBox}>
        <Text style={styles.text}>{text}</Text>
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/camera")}>
        <Text style={styles.buttonText}>Scan Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", paddingTop: 50, paddingHorizontal: 20 },
  title: { fontSize: 24, color: "white", fontWeight: "bold", marginBottom: 10 },
  textBox: { backgroundColor: "#222", padding: 15, borderRadius: 10, flex: 1 },
  text: { color: "#fff", fontSize: 16 },
  button: {
    marginTop: 20,
    backgroundColor: "#8338EC",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 18 },
});
