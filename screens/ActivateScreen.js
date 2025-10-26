import React, { useRef, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Animated, Image } from "react-native";

import BottomNav from "../components/BottomNav";

export default function ActivateScreen({ navigation }) {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const swing = Animated.sequence([
      Animated.timing(rotateAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
      Animated.timing(rotateAnim, { toValue: -1, duration: 150, useNativeDriver: true }),
    ]);
    Animated.loop(swing).start();
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ["-10deg", "10deg"],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>STD</Text>
      <Animated.View style={{ transform: [{ rotate: rotation }] }}>
        <Image
          source={require("../assets/bell.png")}
          style={{ width: 150, height: 150, tintColor: "#ff0000" }}
        />
      </Animated.View>

      {/* Nuevo Texto "activar" (en minúsculas) */}
      <Text style={styles.smallActivateText}>activar</Text> 
      
      {/* Botón "activar" (en minúsculas, como en la imagen) */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Schedule")}
      >
        <Text style={styles.buttonText}>activar</Text> 
      </TouchableOpacity>
      
      {/* Si quieres que la pantalla se vea *exactamente* como la imagen,
          donde no hay barra de navegación abajo, puedes comentar o borrar la siguiente línea.
          Si la quieres de vuelta, solo descomenta. */}
      {/* <BottomNav navigation={navigation} /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#000", 
    alignItems: "center", 
    justifyContent: "center" 
  },
  title: { 
    color: "#fff", 
    fontSize: 28, 
    marginBottom: 30, 
    fontWeight: "bold" 
  },
  // Nuevo estilo para el texto "activar" pequeño
  smallActivateText: {
    color: "#fff", // Color blanco
    fontSize: 24,  // Un poco más grande que el texto del botón, pero más pequeño que el título
    fontWeight: "bold",
    marginTop: 60, // Espacio entre la campana y este texto
    marginBottom: 20, // Espacio entre este texto y el botón
  },
  button: {
    backgroundColor: "#ff0000",
    padding: 15,
    borderRadius: 10,
    // Eliminamos el marginTop aquí porque ahora el espaciado lo maneja smallActivateText
    // y el `justifyContent: "center"` del container ya lo posiciona.
    // Si necesitas moverlo más abajo, puedes probar con `position: 'absolute', bottom: 50`
    // pero `justifyContent: "center"` con `flex: 1` ya debería hacer el truco.
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold",
    fontSize: 20, // Ajustamos el tamaño de la fuente para que coincida mejor con la imagen
  },
});