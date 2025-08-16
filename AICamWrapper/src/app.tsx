import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import CameraScreen from './screens/CameraScreen';
import HistoryScreen from './screens/HistoryScreen';
import SettingsScreen from './screens/SettingsScreen';
import Toast from './components/Toast';
import { View, Text } from 'react-native';

const Drawer = createDrawerNavigator();

function AboutScreen() {
	return (
		<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
			<Text style={{ color: '#fff' }}>AICamWrapper — Demo app with AI stubs</Text>
		</View>
	);
}

export default function App() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider>
				<NavigationContainer theme={DarkTheme}>
					<StatusBar style="light" />
					<Drawer.Navigator
						screenOptions={{
							headerShown: false,
							drawerType: 'front',
							drawerStyle: { width: 280 },
						}}
						initialRouteName="Camera"
					>
						<Drawer.Screen name="Camera" component={CameraScreen} />
						<Drawer.Screen name="History" component={HistoryScreen} />
						<Drawer.Screen name="Settings" component={SettingsScreen} />
						<Drawer.Screen name="About" component={AboutScreen} />
					</Drawer.Navigator>
					<Toast />
				</NavigationContainer>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	);
}