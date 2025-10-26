import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

export default function LoginScreen({ navigation }) {
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === "1234") navigation.navigate("Activate");
    else alert("Contraseña incorrecta");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>STD</Text>
      <Text style={styles.label}>Escribe la contraseña</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="contraseña"
        placeholderTextColor="#aaa"
        onChangeText={setPassword}
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", alignItems: "center", justifyContent: "center" },
  title: { color: "#fff", fontSize: 28, marginBottom: 20, fontWeight: "bold" },
  label: { color: "#fff", marginBottom: 10 },
  input: {
    backgroundColor: "#b30000",
    color: "#fff",
    width: "80%",
    padding: 10,
    borderRadius: 10,
    textAlign: "center",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#ff0000",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
