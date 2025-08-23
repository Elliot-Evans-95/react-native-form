import { StyleSheet, View } from "react-native";
import {SafeAreaProvider} from "react-native-safe-area-context";
import PaymentScreen from "@/app/features/payment-transfer/screens/PaymentScreen";

export default function Index() {
  return (
      <SafeAreaProvider>
        <View style={styles.container}>
            <PaymentScreen />
        </View>
      </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  calloutWrapper: {
      borderRadius: 4,
  },
  calloutContainer: {
      padding: 4,
      flex: 1,
  }
});
