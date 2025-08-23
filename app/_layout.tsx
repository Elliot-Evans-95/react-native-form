import { Stack } from "expo-router";

export default function RootLayout() {
  return (
      <Stack
          screenOptions={{
              headerStyle: {
                  backgroundColor: '#127067',
              },
              headerTitle: 'Payment',
              headerTintColor: '#fff',
              headerTitleStyle: {
                  fontWeight: 'bold',
              },
          }}>
          <Stack.Screen />
      </Stack>
  );
}
