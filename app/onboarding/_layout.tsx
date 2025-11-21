import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="auth" />
      <Stack.Screen name="verify-email" />
      <Stack.Screen name="verified" />
      <Stack.Screen name="car-brand" />
      <Stack.Screen name="car-model" />
      <Stack.Screen name="car-details" />
      <Stack.Screen name="cta" />
      <Stack.Screen name="car-info" />
      <Stack.Screen name="complete" />
    </Stack>
  );
} 