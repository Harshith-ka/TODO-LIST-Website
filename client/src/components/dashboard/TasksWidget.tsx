import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import BaseWidget from './BaseWidget';
import { theme } from '../../theme/theme';
import apiClient from '../../api/client';
import { useWorkspace } from '../../context/WorkspaceContext';
import { CheckCircle2, Circle } from 'lucide-react-native';

export default function TasksWidget() {
    const { currentWorkspace } = useWorkspace();
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (currentWorkspace) {
            fetchTasks();
        }
    }, [currentWorkspace]);

    const fetchTasks = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get('/tasks');
            setTasks(response.data.slice(0, 3)); // Show top 3
        } catch (error) {
            console.error('Error fetching tasks for widget:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <BaseWidget title="Top Tasks" onPress={() => {/* Navigate to Tasks */ }}>
            {isLoading ? (
                <ActivityIndicator color={theme.colors.primary} />
            ) : tasks.length === 0 ? (
                <Text style={styles.emptyText}>No tasks for this workspace</Text>
            ) : (
                <View>
                    {tasks.map((task: any) => (
                        <View key={task._id} style={styles.taskItem}>
                            {task.status === 'Done' ? (
                                <CheckCircle2 size={18} color={theme.colors.success} />
                            ) : (
                                <Circle size={18} color={theme.colors.textMuted} />
                            )}
                            <Text style={[
                                styles.taskTitle,
                                task.status === 'Done' && styles.taskDone
                            ]}>
                                {task.title}
                            </Text>
                        </View>
                    ))}
                </View>
            )}
        </BaseWidget>
    );
}

const styles = StyleSheet.create({
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.sm,
    },
    taskTitle: {
        marginLeft: theme.spacing.sm,
        fontSize: 14,
        color: theme.colors.text,
    },
    taskDone: {
        textDecorationLine: 'line-through',
        color: theme.colors.textMuted,
    },
    emptyText: {
        color: theme.colors.textMuted,
        fontStyle: 'italic',
        textAlign: 'center',
        marginVertical: theme.spacing.md,
    },
});
