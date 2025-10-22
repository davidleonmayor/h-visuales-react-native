import React, { Component } from "react";
import { Text, Pressable, StyleSheet, Alert, ViewStyle } from "react-native";

interface Props {
  label: string;
  onPress: () => void;
  onLongPress: () => void;
  position: "left" | "right";
  backgroundColor: string;
}

export class FAB extends Component<Props> {
  // Estilos base
  private readonly style = StyleSheet.create({
    button: {
      position: "absolute",
      bottom: 40,
      // backgroundColor: "#000",
      borderRadius: 30,
      width: 60,
      height: 60,
      justifyContent: "center",
      alignItems: "center",
      elevation: 5,
    },
    text: {
      color: "#fff",
      fontSize: 24,
      fontWeight: "bold",
    },
  });

  // Métodos (por defecto, solo para pruebas si no llegan props)
  handlePress() {
    Alert.alert("FAB", "Botón presionado");
  }

  handleLongPress() {
    Alert.alert("FAB", "Botón presionado largo");
  }

  render() {
    const { label, onPress, onLongPress, position, backgroundColor } =
      this.props;

    // Determina la posición dinámica
    const positionStyle: ViewStyle =
      position === "left" ? { left: 30 } : { right: 30 };

    return (
      <Pressable
        onPress={onPress || this.handlePress}
        onLongPress={onLongPress || this.handleLongPress}
        style={[this.style.button, positionStyle, { backgroundColor }]}
      >
        <Text style={this.style.text}>{label}</Text>
      </Pressable>
    );
  }
}
