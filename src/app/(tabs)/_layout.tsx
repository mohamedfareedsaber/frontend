import { Redirect, Tabs } from 'expo-router';
import { Text } from 'react-native';
import { AnimatedTabIcon } from '@/components/AnimatedTabIcon';
import { useAuth } from '@/context/AuthContext';

const tabs = {
  home: { label: 'الرئيسية', icon: 'home' as const },
  unit: { label: 'وحدتي', icon: 'unit' as const },
  requests: { label: 'طلباتي', icon: 'requests' as const },
  dues: { label: 'المستحقات', icon: 'dues' as const },
  account: { label: 'حسابي', icon: 'account' as const },
};

export default function TabsLayout() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect href="/" />;

  return (
    <Tabs
      initialRouteName="home"
      screenOptions={({ route }: { route: { name: string } }) => {
        const config = tabs[route.name as keyof typeof tabs] ?? tabs.home;
        return {
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: '#123A56',
          tabBarInactiveTintColor: '#7A8D96',
          tabBarStyle: {
            height: 82,
            paddingTop: 9,
            paddingBottom: 11,
            borderTopWidth: 0,
            backgroundColor: '#FFFFFF',
            shadowColor: '#08283D',
            shadowOffset: { width: 0, height: -8 },
            shadowOpacity: 0.08,
            shadowRadius: 20,
            elevation: 14,
          },
          tabBarLabel: ({ focused }: { focused: boolean }) => (
            <Text
              style={{
                color: focused ? '#123A56' : '#7A8D96',
                fontSize: 10,
                fontFamily: focused ? 'Alexandria_700Bold' : 'Alexandria_500Medium',
                marginTop: 3,
              }}
            >
              {config.label}
            </Text>
          ),
          tabBarIcon: ({ focused }: { focused: boolean }) => (
            <AnimatedTabIcon name={config.icon} focused={focused} />
          ),
        };
      }}
    >
      <Tabs.Screen name="account" options={{ title: 'حسابي' }} />
      <Tabs.Screen name="dues" options={{ title: 'المستحقات' }} />
      <Tabs.Screen name="requests" options={{ title: 'طلباتي' }} />
      <Tabs.Screen name="unit" options={{ title: 'وحدتي' }} />
      <Tabs.Screen name="home" options={{ title: 'الرئيسية' }} />
    </Tabs>
  );
}
