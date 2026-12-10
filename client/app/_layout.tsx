import { Stack } from 'expo-router';
import { AuthProvider, useAuth } from '../src/context/AuthContext.js';
import { WorkspaceProvider } from '../src/context/WorkspaceContext.js';
import { NotificationProvider } from '../src/context/NotificationContext.js';
import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

function RootLayoutNav() {
    const { isAuthenticated, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === '(auth)';

        if (!isAuthenticated && !inAuthGroup) {
            // Redirect to login if not authenticated
            router.replace('/(auth)/login');
        } else if (isAuthenticated && inAuthGroup) {
            // Redirect to home if authenticated and in auth pages
            router.replace('/(main)/home');
        }
    }, [isAuthenticated, isLoading, segments]);

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(main)" options={{ headerShown: false }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <WorkspaceProvider>
                <NotificationProvider>
                    <StatusBar style="light" />
                    <RootLayoutNav />
                </NotificationProvider>
            </WorkspaceProvider>
        </AuthProvider>
    );
}
