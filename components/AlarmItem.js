import React, { useState, useEffect } from "react";
import { View, Text, Switch, StyleSheet, Alert, Platform } from "react-native";
import * as Notifications from "expo-notifications";

export default function AlarmItem({ hour, minute, days }) {
  const [enabled, setEnabled] = useState(false);

  // Crear canal para Android
  useEffect(() => {
    if (Platform.OS === "android") {
      Notifications.setNotificationChannelAsync("alarm-channel", {
        name: "Alarmas",
        importance: Notifications.AndroidImportance.HIGH,
        sound: "default", // usa sonido por defecto de Android
      });
    }
  }, []);

  // Solicitar permisos de notificación
  const requestPermissions = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permiso denegado",
        "Necesitas habilitar las notificaciones para usar la alarma"
      );
      return false;
    }
    return true;
  };

  const handleToggle = async () => {
    const newState = !enabled;
    setEnabled(newState);

    if (newState) {
      const permissionGranted = await requestPermissions();
      if (!permissionGranted) return;

      // Configurar fecha de trigger
      let trigger = new Date();
      trigger.setHours(hour);
      trigger.setMinutes(minute);
      trigger.setSeconds(0);

      // Si la hora ya pasó, pasa al día siguiente
      if (trigger <= new Date()) {
        trigger.setDate(trigger.getDate() + 1);
      }

      // Programar la notificación
     await Notifications.scheduleNotificationAsync({
  content: {
    title: "⏰ Alarma activada",
    body: `Tu alarma sonará a las ${hour}:${minute.toString().padStart(2, "0")}`,
    sound: "default",
  },
  trigger: { type: "date", date: trigger }, // ✅ nuevo formato
  android: { channelId: "alarm-channel" },
});


      Alert.alert("Alarma programada", `Se activó para las ${hour}:${minute}`);
    } else {
      Alert.alert("Alarma desactivada");
    }
  };

  return (
    <View style={styles.item}>
      <View>
        <Text style={styles.time}>
          {hour}:{minute.toString().padStart(2, "0")}
        </Text>
        <Text style={styles.days}>{days}</Text>
      </View>
      <Switch value={enabled} onValueChange={handleToggle} />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e1e1e",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  time: { color: "#fff", fontSize: 24 },
  days: { color: "#aaa", fontSize: 14 },
});
