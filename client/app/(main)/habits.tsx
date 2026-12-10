import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { theme } from '../../src/theme/theme.js';
import { useWorkspace } from '../../src/context/WorkspaceContext.js';
import apiClient from '../../src/api/client.js';
import { Plus, Flame, CheckCircle2, Circle } from 'lucide-react-native';

export default function HabitsScreen() {
    const { currentWorkspace } = useWorkspace();
    const [habits, setHabits] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (currentWorkspace) {
            fetchHabits();
        }
    }, [currentWorkspace]);

    const fetchHabits = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get('/habits');
            setHabits(response.data);
        } catch (error) {
            console.error('Error fetching habits:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Daily Habits</Text>
                <TouchableOpacity style={styles.addBtn}>
                    <Plus size={20} color="white" />
                </TouchableOpacity>
            </View>

            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {habits.map((habit: any) => (
                        <TouchableOpacity key={habit._id} style={styles.habitCard}>
                            <View style={styles.habitMain}>
                                <View>
                                    <Text style={styles.habitTitle}>{habit.title}</Text>
                                    <Text style={styles.habitDetail}>{habit.frequency}</Text>
                                </View>
                                <View style={styles.streakBadge}>
                                    <Flame size={16} color={theme.colors.warning} />
                                    <Text style={styles.streakText}>{habit.streak}</Text>
                                </View>
                            </View>

                            <View style={styles.weekView}>
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                    <View key={i} style={styles.dayContainer}>
                                        <Text style={styles.dayText}>{day}</Text>
                                        <View style={[styles.dayCircle, i < 3 && styles.dayActive]}>
                                            <CheckCircle2 size={16} color={i < 3 ? 'white' : 'transparent'} />
                                        </View>
                                    </View>
                                ))}
                            </View>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    addBtn: {
        backgroundColor: theme.colors.primary,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        padding: theme.spacing.lg,
    },
    habitCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        padding: theme.spacing.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: theme.spacing.md,
    },
    habitMain: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    habitTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    habitDetail: {
        fontSize: 14,
        color: theme.colors.textMuted,
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    streakText: {
        color: theme.colors.warning,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    weekView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayContainer: {
        alignItems: 'center',
    },
    dayText: {
        fontSize: 12,
        color: theme.colors.textMuted,
        marginBottom: 6,
    },
    dayCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: theme.colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayActive: {
        backgroundColor: theme.colors.success,
        borderColor: theme.colors.success,
    },
});
