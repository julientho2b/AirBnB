import { Stack } from "expo-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function RootNavigator() {
  const { userToken, userId } = useContext(AuthContext);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!userToken || !userId}>
        <Stack.Screen name="(auth)"></Stack.Screen>
      </Stack.Protected>
      <Stack.Protected guard={userToken && userId}>
        <Stack.Screen name="(main)"></Stack.Screen>
      </Stack.Protected>
    </Stack>
  );
}
