import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useState } from "react";
import { Link } from "expo-router";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const { authentification } = useContext(AuthContext);

  const handleSubmit = async () => {
    if (!email || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    try {
      const { data } = await axios.post(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/log_in",
        {
          email,
          password,
        },
      );
      console.log(data);
      if (data.token) {
        setErrorMessage("");
        // la suite au prochain épisode !
        authentification(data.token, data.id);
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.error);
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
          <Text style={styles.title}>Sign in</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="email"
            value={email}
            autoCapitalize="none"
            onChangeText={(text) => {
              setEmail(text);
            }}
          />
          <TextInput
            style={styles.input}
            placeholder="password"
            value={password}
            autoCapitalize="none"
            secureTextEntry
            onChangeText={(text) => {
              setPassword(text);
            }}
          />
        </View>
        {errorMessage ? (
          <Text style={styles.errorMessage}>{errorMessage}</Text>
        ) : null}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Sign in</Text>
        </TouchableOpacity>
        <Link href="/signup">
          <Text style={styles.registerText}>No account? Register</Text>
        </Link>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 40,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#717171",
    marginTop: 20,
    marginBottom: 80,
  },
  inputContainer: {
    marginTop: 60,
    alignItems: "center",
    marginBottom: 80,
  },
  input: {
    width: "80%",
    height: 40,
    borderRadius: 5,
    marginBottom: 20,
    borderBottomColor: "#FABAC0",
    borderBottomWidth: 2,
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
    marginTop: 80,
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
    textAlign: "center",
  },
});
