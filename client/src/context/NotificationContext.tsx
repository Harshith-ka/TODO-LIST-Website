import React, { createContext, useContext, useState, useCallback } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { theme } from '../theme/theme';

type NotificationType = 'success' | 'error' | 'info';

interface NotificationContextType {
    showNotification: (message: string, type?: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [message, setMessage] = useState('');
    const [type, setType] = useState<NotificationType>('info');
    const [visible, setVisible] = useState(false);
    const opacity = useState(new Animated.Value(0))[0];

    const showNotification = useCallback((msg: string, t: NotificationType = 'info') => {
        setMessage(msg);
        setType(t);
        setVisible(true);

        Animated.sequence([
            Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
            Animated.delay(2000),
            Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]).start(() => setVisible(false));
    }, [opacity]);

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {visible && (
                <Animated.View style={[
                    styles.notification,
                    { opacity, backgroundColor: type === 'success' ? theme.colors.success : type === 'error' ? theme.colors.error : theme.colors.primary }
                ]}>
                    <Text style={styles.text}>{message}</Text>
                </Animated.View>
            )}
        </NotificationContext.Provider>
    );
};

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) throw new Error('useNotification must be used within NotificationProvider');
    return context;
};

const styles = StyleSheet.create({
    notification: {
        position: 'absolute',
        top: 60,
        left: 20,
        right: 20,
        padding: 16,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        zIndex: 9999,
    },
    text: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    }
});
