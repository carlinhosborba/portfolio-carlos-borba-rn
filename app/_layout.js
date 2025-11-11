import { Tabs } from 'expo-router';
import { colors } from '../styles';
import { StatusBar } from 'expo-status-bar';

export default function Layout() {
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          tabBarStyle: { backgroundColor: colors.card, borderTopColor: '#111' },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.subtext,
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="about" options={{ title: 'Sobre' }} />
        <Tabs.Screen name="academic" options={{ title: 'Acadêmica' }} />
        <Tabs.Screen name="professional" options={{ title: 'Profissional' }} />
        <Tabs.Screen name="projects" options={{ title: 'Projetos' }} />
        <Tabs.Screen name="extra" options={{ title: 'Extra' }} />
      </Tabs>
    </>
  );
}
