import {
  Alert,
  Button,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import SelectDropdown from "react-native-select-dropdown";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

const Countries = ["Sri Lanka", "Australia", "India"];

export function SignUp() {
  const [getImageUri, setImageUri] = useState(require("./assets/chat.png"));

  const ui = (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={false} />

      <Image source={getImageUri} style={styles.image1} />

      <Button
        title="Select Profile Picture"
        onPress={async () => {
          const result = await ImagePicker.launchImageLibraryAsync();

          if (!result.canceled) {
            setImageUri({ uri: result.assets[0].uri });
          } else {
            Alert.alert("Message", "You did not select any image");
          }
        }}
      />

      <View style={styles.view1}>
        <Text style={styles.text1}>First Name</Text>
        <TextInput style={styles.textInput1} autoCorrect={false} />
      </View>
      <View style={styles.view1}>
        <Text style={styles.text1}>Last Name</Text>
        <TextInput style={styles.textInput1} autoCorrect={false} />
      </View>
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
      <View style={styles.view1}>
        <Text style={styles.text1}>Country</Text>
        <SelectDropdown
          data={Countries}
          buttonStyle={{
            borderRadius: 5,
            borderColor: "black",
            borderWidth: 1,
            height: 40,
            marginTop: 5,
            width: "100%",
            backgroundColor: "transparent",
          }}
          defaultButtonText="Select Country"
          dropdownStyle={{
            borderRadius: 10,
            borderColor: "black",
            borderWidth: 1,
            backgroundColor: "transparent",
          }}
          rowStyle={{
            width: "100%",
            backgroundColor: "white",
            height: 40,
            borderColor: "black",
            borderWidth: 1,
          }}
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
  },
  image1: {
    width: 90,
    height: 90,
    objectFit: "contain",
    marginBottom: 20,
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
