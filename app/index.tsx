import { View } from "react-native";
import {SafeAreaProvider} from "react-native-safe-area-context";
import PaymentScreen from "@/app/features/payment-transfer/screens/PaymentScreen";
import { styles } from './index.styles';

export default function Index() {
  return (
      <SafeAreaProvider>
        <View style={styles.container}>
            <PaymentScreen />
        </View>
      </SafeAreaProvider>
  );
}

