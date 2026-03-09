import { SafeAreaView, StatusBar, StyleSheet } from "react-native";

export function Chat() {
  const ui = (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={false} />
    </SafeAreaView>
  );
  return ui;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
