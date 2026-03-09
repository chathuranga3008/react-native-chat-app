import {
  Button,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export function SignIn() {
  const ui = (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={false} />

      <Image source={require("./assets/chat.png")} style={styles.image1} />

      <View style={styles.view1}>
        <Text style={styles.text1}>Mobile</Text>
        <TextInput style={styles.textInput1} autoCorrect={false} />
      </View>
      <View style={styles.view1}>
        <Text style={styles.text1}>Password</Text>
        <TextInput
          style={styles.textInput1}
          secureTextEntry={true}
          autoCorrect={false}
        />
      </View>

      <View>
        <Button title="Sign In" />
        <Button title="Create New Account" color={"red"} />
      </View>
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
    marginBottom: 20,
  },
  image1: {
    width: 90,
    height: 90,
    objectFit: "contain",
  },
  view1: {
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  text1: {
    fontSize: 16,
    fontWeight: "bold",
  },
  textInput1: {
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 5,
    marginTop: 5,
    fontSize: 20,
    padding: 5,
    width: "100%",
  },
});
