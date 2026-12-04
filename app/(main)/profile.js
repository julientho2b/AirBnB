import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from "react-native";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import axios from "axios";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { userId, userToken, authentification } = useContext(AuthContext);

  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");
  const [picture, setPicture] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${userToken}`,
            },
          },
        );

        setUser(response.data);
        setEmail(response.data.email);
        setUsername(response.data.username);
        setDescription(response.data.description);
      } catch (error) {
        console.log(error.response?.data || error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (userId && userToken) {
      fetchUser();
    }
  }, [userId, userToken]);

  const choosePicture = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status === "granted") {
      const { assets } = await ImagePicker.launchImageLibraryAsync();

      if (assets) {
        setPicture(assets[0].uri);
      }
    } else {
      alert("Votre requête ne peut aboutir");
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status === "granted") {
      const { assets } = await ImagePicker.launchCameraAsync();

      if (assets) {
        setPicture(assets[0].uri);
      }
    } else {
      alert("Votre requête ne peut aboutir");
    }
  };

  const sendPicture = async () => {
    if (!picture) {
      alert("Choisissez une photo");
      return;
    }

    const formData = new FormData();
    const splitedPicture = picture.split(".");

    formData.append("photo", {
      uri: picture,
      name: `my-awesome-pic.${splitedPicture[splitedPicture.length - 1]}`,
      type: `image/${splitedPicture[splitedPicture.length - 1]}`,
    });

    try {
      const response = await axios.put(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/upload_picture",
        formData,
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log(response.data);

      const updatedUser = await axios.get(
        `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        },
      );

      setUser(updatedUser.data);
      setPicture(null);

      alert("Photo mise à jour !");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleUpdate = async () => {
    try {
      const response = await axios.put(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/update",
        {
          email,
          username,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        },
      );

      setUser(response.data);
      alert("Informations mises à jour !");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Erreur lors de la modification");
    }
  };

  const handleLogout = async () => {
    await authentification(null, null);
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/logo.png")}
          style={{ width: 50, height: 50 }}
        />
      </View>
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          style={styles.screen}
        >
          <View style={styles.photoRow}>
            <View style={styles.avatar}>
              {picture || user?.photo ? (
                <Image
                  source={{ uri: picture || user.photo?.url || user.photo }}
                  style={styles.avatarImage}
                />
              ) : (
                <FontAwesome name="user" size={120} color="#E4E4E4" />
              )}
            </View>

            <View style={styles.photoActions}>
              <TouchableOpacity onPress={choosePicture}>
                <FontAwesome name="photo" size={28} color="#666" />
              </TouchableOpacity>
              <TouchableOpacity onPress={takePhoto}>
                <FontAwesome name="camera" size={28} color="#666" />
              </TouchableOpacity>
            </View>
          </View>

          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            multiline
          />

          <TouchableOpacity
            style={styles.button}
            onPress={async () => {
              await handleUpdate();
              if (picture) await sendPicture();
            }}
          >
            <Text style={styles.buttonText}>Update</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.logoutButton]}
            onPress={handleLogout}
          >
            <Text style={styles.buttonText}>Log out</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E4E4E4",
    width: "100%",
  },
  safeArea: { flex: 1, backgroundColor: "white" },
  screen: { flex: 1, backgroundColor: "white" },
  content: { alignItems: "center", paddingHorizontal: 40, paddingVertical: 20 },
  photoRow: { alignSelf: "stretch", alignItems: "center", marginBottom: 40 },
  avatar: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 2,
    borderColor: "#FFB1B5",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  avatarImage: { width: "100%", height: "100%" },
  photoActions: {
    position: "absolute",
    right: 15,
    top: 35,
    height: 100,
    justifyContent: "space-between",
  },
  input: {
    width: "100%",
    height: 40,
    fontSize: 16,
    borderBottomWidth: 2,
    borderBottomColor: "#FFB1B5",
    marginBottom: 30,
  },
  textArea: {
    width: "100%",
    height: 100,
    fontSize: 16,
    borderWidth: 2,
    borderColor: "#FFB1B5",
    padding: 10,
    textAlignVertical: "top",
    marginTop: 15,
    marginBottom: 60,
  },
  button: {
    width: 205,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: "#FF4C55",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logoutButton: { backgroundColor: "#E4E4E4" },
  buttonText: { fontSize: 18, color: "#666" },
});
