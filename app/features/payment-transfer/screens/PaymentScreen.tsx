import React from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import {DomesticTransferForm} from "@/app/features/payment-transfer/domestic/components/DomesticTransferForm";
import {
    InternationalTransferForm
} from "@/app/features/payment-transfer/international/components/InternationTransferForm";

const Tab = createMaterialTopTabNavigator();

const PaymentScreen = () => {
  return (
    <View style={styles.screenContainer}>
      <Tab.Navigator
        screenOptions={{
          tabBarLabelStyle: styles.tabLabel,
          tabBarStyle: styles.tabBar,
          tabBarIndicatorStyle: styles.tabIndicator,
          tabBarActiveTintColor: '#127067',
          tabBarInactiveTintColor: '#666',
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

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  container: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  submitButton: {
    backgroundColor: '#127067',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  tabBar: {
    backgroundColor: '#fff',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'none',
  },
  tabIndicator: {
    backgroundColor: '#127067',
    height: 3,
  },
});

export default PaymentScreen;
