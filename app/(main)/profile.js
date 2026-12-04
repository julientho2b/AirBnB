import { Text, View, TouchableOpacity } from "react-native";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";

export default function ProfileScreen() {
  const { logout } = useContext(AuthContext);
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>This is the ProfileScreen component</Text>
      <TouchableOpacity onPress={logout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
