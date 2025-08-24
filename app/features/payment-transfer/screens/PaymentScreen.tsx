import React from 'react';
import {
  View,
} from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import {DomesticTransferForm} from "@/app/features/payment-transfer/domestic/components/DomesticTransferForm";
import {
    InternationalTransferForm
} from "@/app/features/payment-transfer/international/components/InternationTransferForm";
import { styles } from './PaymentScreen.styles';
import { colors } from '@/app/shared/constants/colors';

const Tab = createMaterialTopTabNavigator();

const PaymentScreen = () => {
  return (
    <View style={styles.screenContainer}>
      <Tab.Navigator
        screenOptions={{
          tabBarLabelStyle: styles.tabLabel,
          tabBarStyle: styles.tabBar,
          tabBarIndicatorStyle: styles.tabIndicator,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
        }}
      >
        <Tab.Screen
          name="Domestic"
          component={DomesticTransferForm}
          options={{ title: 'Domestic' }}
        />
        <Tab.Screen
          name="International"
          component={InternationalTransferForm}
          options={{ title: 'International' }}
        />
      </Tab.Navigator>
    </View>
  );
};


export default PaymentScreen;
