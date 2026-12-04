import { Stack } from "expo-router";
export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false, title: "login" }}
      />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
    </Stack>
  );
}
