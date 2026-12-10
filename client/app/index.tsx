import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext.js';

export default function Index() {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) return null;

    if (isAuthenticated) {
        return <Redirect href="/(main)/home" />;
    }

    return <Redirect href="/(auth)/login" />;
}
