import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Text, View, StyleSheet } from 'react-native';

// Import screens
import HomeScreen from './screens/HomeScreen';
import BuyGoodsScreen from './screens/BuyGoodsScreen';
import SendMoneyScreen from './screens/SendMoneyScreen';
import TransactionsScreen from './screens/TransactionsScreen';
import ProfileScreen from './screens/ProfileScreen';
import MyAccountScreen from './screens/MyAccountScreen';
import LoansScreen from './screens/LoansScreen';
import GoalsScreen from './screens/GoalsScreen';
import ManageCardsScreen from './screens/ManageCardsScreen';
import InsuranceScreen from './screens/InsuranceScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigator for Quick Action Screens
const QuickActionStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#0052CC',
      },
      headerTintColor: '#FFFFFF',
      headerTitleStyle: {
        fontWeight: '600',
      },
    }}
  >
    <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="MyAccount" component={MyAccountScreen} options={{ title: 'My Account' }} />
    <Stack.Screen name="Loans" component={LoansScreen} options={{ title: 'Loan Services' }} />
    <Stack.Screen name="Goals" component={GoalsScreen} options={{ title: 'Financial Goals' }} />
    <Stack.Screen name="ManageCards" component={ManageCardsScreen} options={{ title: 'Manage Cards' }} />
    <Stack.Screen name="Insurance" component={InsuranceScreen} options={{ title: 'Insurance Services' }} />
  </Stack.Navigator>
);

// Custom Tab Icons Component
const TabIcon = ({ icon, focused }: { icon: string; focused: boolean }) => (
  <View style={styles.tabIconContainer}>
    <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{icon}</Text>
  </View>
);

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#0052CC" />
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#0052CC',
            tabBarInactiveTintColor: '#7A7A7A',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopWidth: 1,
              borderTopColor: '#E0E0E0',
              paddingBottom: 8,
              paddingTop: 8,
              height: 70,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 8,
            },
            headerStyle: {
              backgroundColor: '#0052CC',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: '600',
            },
          }}
        >
          <Tab.Screen
            name="Home"
            component={QuickActionStack}
            options={{
              title: 'Family Bank',
              tabBarLabel: 'Home',
              tabBarIcon: ({ focused }) => (
                <TabIcon icon="🏠" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="BuyGoods"
            component={BuyGoodsScreen}
            options={{
              title: 'Buy Goods',
              tabBarLabel: 'Buy',
              tabBarIcon: ({ focused }) => (
                <TabIcon icon="🛒" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="SendMoney"
            component={SendMoneyScreen}
            options={{
              title: 'Send Money',
              tabBarLabel: 'Send',
              tabBarIcon: ({ focused }) => (
                <TabIcon icon="💸" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Transactions"
            component={TransactionsScreen}
            options={{
              title: 'Transactions',
              tabBarLabel: 'History',
              tabBarIcon: ({ focused }) => (
                <TabIcon icon="📊" focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              title: 'Profile',
              tabBarLabel: 'Profile',
              tabBarIcon: ({ focused }) => (
                <TabIcon icon="👤" focused={focused} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 2,
  },
  tabIconFocused: {
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  tabLabelFocused: {
    fontWeight: '600',
  },
});
