import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { useState } from "react";
import axios from "axios";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [description, setDescription] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const handleSubmit = async () => {
    if (!email || !username || !description || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    if (password === confirmPassword) {
      setErrorMessage("Passwords do not match");
    }
    try {
      const response = await axios.post(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/sign_up",
        {
          email,
          username,
          description,
          password,
        },
      );
      console.log(response.data);
      if (response.data.token) {
        setErrorMessage("");
      }
    } catch (error) {
      setErrorMessage(error.response.data.error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <KeyboardAwareScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Image
            source={require("../../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Sign up</Text>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
            }}
          />

          <TextInput
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
            }}
          />

          <TextInput
            style={styles.inputDescription}
            placeholder="Describe yourself in a few words"
            multiline
            value={description}
            onChangeText={(text) => {
              setDescription(text);
            }}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
            }}
          />
          <TextInput
            style={styles.input}
            placeholder="confirm password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
            }}
          />
        </View>
        {errorMessage ? (
          <Text style={styles.errorMessage}>{errorMessage}</Text>
        ) : null}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Sign up</Text>
        </TouchableOpacity>
        <Link href="/">
          <Text style={styles.registerText}>
            Already have an account? Sign in
          </Text>
        </Link>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
  header: {
    alignItems: "center",
    marginTop: 40,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 40,
  },
  inputContainer: {
    alignItems: "center",
    marginBottom: 80,
    width: "100%",
  },
  input: {
    width: "80%",
    height: 40,
    borderBottomWidth: 2,
    borderBottomColor: "#FABAC0",
    marginBottom: 20,
  },
  inputDescription: {
    width: "80%",
    height: 80,
    borderWidth: 2,
    borderColor: "#FABAC0",
    marginBottom: 20,
  },
  button: {
    width: "40%",
    borderColor: "#F6585D",
    borderWidth: 2,
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  buttonText: {
    color: "#717171",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  registerText: {
    color: "#717171",
    fontSize: 14,
    textAlign: "center",
  },
  errorMessage: {
    color: "red",
    marginBottom: 10,
  },
});
