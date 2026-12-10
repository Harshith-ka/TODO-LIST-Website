import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../../theme/theme';
import { ChevronRight } from 'lucide-react-native';

interface BaseWidgetProps {
    title: string;
    onPress?: () => void;
    children: React.ReactNode;
    footer?: React.ReactNode;
}

export default function BaseWidget({ title, onPress, children, footer }: BaseWidgetProps) {
    return (
        <TouchableOpacity
            activeOpacity={onPress ? 0.7 : 1}
            onPress={onPress}
            style={styles.container}
        >
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                {onPress && <ChevronRight size={18} color={theme.colors.textMuted} />}
            </View>

            <View style={styles.content}>
                {children}
            </View>

            {footer && (
                <View style={styles.footer}>
                    {footer}
                </View>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        width: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    title: {
        fontSize: 14,
        fontWeight: 'bold',
        color: theme.colors.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    content: {
        flex: 1,
    },
    footer: {
        marginTop: theme.spacing.sm,
        paddingTop: theme.spacing.xs,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.05)',
    },
});
