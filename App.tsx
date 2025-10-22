import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Alert } from "react-native";

import { FAB } from "./components/FAB";
import { useCounter } from "./victor/counter-app/hooks/useCounter";

export default function App() {
  const { counter, history, decrement, increment, resetCounter } = useCounter({
    initialValue: 0,
    max: 20,
    min: 0,
    decStep: 1,
    incStep: 1,
  });

  function reloatCounter() {
    Alert.alert("Warning", "Are you sure that you want to reset the counter?", [
      {
        text: "Ok",
        onPress: () => {
          resetCounter();
        },
      },
      {
        text: "Calcel",
        onPress: () => {},
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.history}>History: {history.join(",")}</Text>
      <Text style={styles.textHuge}>{counter}</Text>

      <FAB
        label="+1"
        onPress={increment}
        onLongPress={reloatCounter}
        position="right"
        backgroundColor="green"
      />

      <FAB
        label="-1"
        onPress={decrement}
        onLongPress={reloatCounter}
        position="left"
        backgroundColor="red"
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  textHuge: {
    fontSize: 96,
    fontWeight: "bold",
    color: "#000",
  },
  history: {
    fontSize: 20,
    fontWeight: "ultralight",
    marginHorizontal: 20,
  },
});
