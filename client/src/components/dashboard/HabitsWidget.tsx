import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import BaseWidget from './BaseWidget';
import { theme } from '../../theme/theme';
import apiClient from '../../api/client';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Flame } from 'lucide-react-native';

export default function HabitsWidget() {
    const { currentWorkspace } = useWorkspace();
    const [habits, setHabits] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (currentWorkspace) {
            fetchHabits();
        }
    }, [currentWorkspace]);

    const fetchHabits = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get('/habits');
            setHabits(response.data.slice(0, 3)); // Show top 3
        } catch (error) {
            console.error('Error fetching habits for widget:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <BaseWidget title="Daily Habits" onPress={() => {/* Navigate to Habits */ }}>
            {isLoading ? (
                <ActivityIndicator color={theme.colors.primary} />
            ) : habits.length === 0 ? (
                <Text style={styles.emptyText}>No habits tracked yet</Text>
            ) : (
                <View>
                    {habits.map((habit: any) => (
                        <View key={habit._id} style={styles.habitItem}>
                            <View style={styles.habitInfo}>
                                <Text style={styles.habitTitle}>{habit.title}</Text>
                                <Text style={styles.frequency}>{habit.frequency}</Text>
                            </View>
                            <View style={styles.streakContainer}>
                                <Flame size={14} color={theme.colors.warning} />
                                <Text style={styles.streakText}>{habit.streak}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            )}
        </BaseWidget>
    );
}

const styles = StyleSheet.create({
    habitItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: theme.spacing.sm,
    },
    habitInfo: {
        flex: 1,
    },
    habitTitle: {
        fontSize: 14,
        color: theme.colors.text,
    },
    frequency: {
        fontSize: 12,
        color: theme.colors.textMuted,
    },
    streakContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.borderRadius.full,
    },
    streakText: {
        marginLeft: 4,
        fontSize: 12,
        fontWeight: 'bold',
        color: theme.colors.warning,
    },
    emptyText: {
        color: theme.colors.textMuted,
        fontStyle: 'italic',
        textAlign: 'center',
        marginVertical: theme.spacing.md,
    },
});
