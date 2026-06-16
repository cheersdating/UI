import { Redirect } from 'expo-router';

export default function Index() {
  // Always redirect to login for MVP (no auth state management yet)
  return <Redirect href="/(auth)/login" />;
}
