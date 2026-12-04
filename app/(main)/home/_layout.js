import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen name="rooms" options={{ headerShown: false }} />

      <Stack.Screen
        name="room"
        options={{
          title: "",
          headerTransparent: true,
        }}
      />
    </Stack>
  );
}
