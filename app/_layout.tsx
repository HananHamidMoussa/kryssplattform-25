
import { Stack } from "expo-router";
export default function RootLayout() {
  return (
// RootLayout defines the overall navigation structure of your app.
// This file defines a stack navigator with two main routes:
// Tabs navigation ((tabs) folder) → our main app navigation.
// Post details screen (postDetails/[id]) → shows a specific post when opened.

    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          title: "Hjem",
        }}
      />
      <Stack.Screen name="postDetails/[id]" />
    </Stack>
  );
}
