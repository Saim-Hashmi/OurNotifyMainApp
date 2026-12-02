import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/screens/Login';
import Support from './src/screens/Support';
import SupportCenter from './src/screens/SupportCenter';
import Vehicle from './src/screens/Vehicle';
import SelectedVehicle from './src/screens/SelectedVehicle';
import Router from './src/screens/Router';
import VehicleExpiry from './src/screens/VehicleExpiry';
import SupportTickets from './src/screens/SupportTickets';

const Stack = createNativeStackNavigator();

function withLegacyNavigation(ScreenComponent) {
  return function WrappedScreen(props) {
    const { navigation, route } = props;
    const legacyNavigation = React.useMemo(
      () => ({
        ...navigation,
        getParam: (key, defaultValue) =>
          route?.params && key in route.params ? route.params[key] : defaultValue,
      }),
      [navigation, route]
    );
    return <ScreenComponent {...props} navigation={legacyNavigation} />;
  };
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Router" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Router" component={withLegacyNavigation(Router)} />
        <Stack.Screen name="VehicleExpiry" component={withLegacyNavigation(VehicleExpiry)} />
        <Stack.Screen name="SupportTickets" component={withLegacyNavigation(SupportTickets)} />
        <Stack.Screen name="Login" component={withLegacyNavigation(Login)} />
        <Stack.Screen name="Support" component={withLegacyNavigation(Support)} />
        <Stack.Screen name="SupportCenter" component={withLegacyNavigation(SupportCenter)} />
        <Stack.Screen name="Vehicle" component={withLegacyNavigation(Vehicle)} />
        <Stack.Screen name="SelectedVehicle" component={withLegacyNavigation(SelectedVehicle)} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
