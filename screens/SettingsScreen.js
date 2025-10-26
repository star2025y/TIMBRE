import React, { useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import BottomNav from "../components/BottomNav";

export default function SettingsScreen({ navigation }) {
  const [volume, setVolume] = useState(true);
  const [time, setTime] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuraciones</Text>
      <View style={styles.row}>
        <Text style={styles.text}>Volumen</Text>
        <Switch value={volume} onValueChange={setVolume} />
      </View>
      <View style={styles.row}>
        <Text style={styles.text}>Tiempo</Text>
        <Switch value={time} onValueChange={setTime} />
      </View>
      <BottomNav navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 20 },
  title: { color: "#fff", fontSize: 24, marginBottom: 20, textAlign: "center" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#111",
    padding: 15,
    borderRadius: 10,
  },
  text: { color: "#fff", fontSize: 18 },
});
