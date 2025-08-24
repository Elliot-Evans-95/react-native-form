import { Stack } from "expo-router";
import { colors } from "@/app/shared/constants/colors";

export default function RootLayout() {
  return (
      <Stack
          screenOptions={{
              headerStyle: {
                  backgroundColor: colors.primary,
              },
              headerTitle: 'Payment',
              headerTintColor: colors.textLight,
              headerTitleStyle: {
                  fontWeight: 'bold',
              },
          }}>
          <Stack.Screen />
      </Stack>
  );
}
