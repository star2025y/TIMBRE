import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import AlarmItem from "../components/AlarmItem";
import BottomNav from "../components/BottomNav";

export default function ScheduleScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Horarios</Text>
      <ScrollView>
        <AlarmItem hour={7} minute={0} days="Lun, Mar, Mié, Jue, Vie" />
        <AlarmItem hour={8} minute={30} days="Lun, Mar, Mié, Jue, Vie" />
        <AlarmItem hour={10} minute={0} days="Lun, Mar, Mié, Jue, Vie" />
      </ScrollView>
      <BottomNav navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 20 },
  title: { color: "#fff", fontSize: 24, marginBottom: 20, textAlign: "center" },
});
