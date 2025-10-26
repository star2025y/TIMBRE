import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BottomNav({ navigation }) {
  return (
    <View style={styles.navbar}>
      <TouchableOpacity onPress={() => navigation.navigate("Activate")}>
        <Ionicons name="home" size={26} color="#ff0000" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Schedule")}>
        <Ionicons name="list" size={26} color="#ff0000" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
        <Ionicons name="settings" size={26} color="#ff0000" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#000",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopColor: "#222",
    borderTopWidth: 1,
  },
});
