import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { theme } from '../../src/theme/theme.js';
import { useWorkspace } from '../../src/context/WorkspaceContext.js';
import apiClient from '../../src/api/client.js';
import { Plus, MoreVertical, Calendar, Tag } from 'lucide-react-native';

const COLUMNS = ['To Do', 'In Progress', 'Done'];

export default function TasksScreen() {
    const { currentWorkspace } = useWorkspace();
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (currentWorkspace) {
            fetchTasks();
        }
    }, [currentWorkspace]);

    const fetchTasks = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const renderTaskCard = (task: any) => (
        <TouchableOpacity key={task._id} style={styles.taskCard}>
            <View style={styles.taskHeader}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <MoreVertical size={16} color={theme.colors.textMuted} />
            </View>

            {task.description ? (
                <Text style={styles.taskDesc} numberOfLines={2}>{task.description}</Text>
            ) : null}

            <View style={styles.taskFooter}>
                <View style={styles.footerItem}>
                    <Calendar size={12} color={theme.colors.textMuted} />
                    <Text style={styles.footerText}>
                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                    </Text>
                </View>
                {task.tags?.length > 0 && (
                    <View style={styles.footerItem}>
                        <Tag size={12} color={theme.colors.primary} />
                        <Text style={[styles.footerText, { color: theme.colors.primary }]}>
                            {task.tags[0]}
                        </Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Kanban Board</Text>
                <TouchableOpacity style={styles.addBtn}>
                    <Plus size={20} color="white" />
                </TouchableOpacity>
            </View>

            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            ) : (
                <ScrollView
                    horizontal
                    pagingEnabled={false}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.boardContent}
                >
                    {COLUMNS.map(column => (
                        <View key={column} style={styles.column}>
                            <View style={styles.columnHeader}>
                                <Text style={styles.columnTitle}>{column}</Text>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>
                                        {tasks.filter((t: any) => t.status === column).length}
                                    </Text>
                                </View>
                            </View>

                            <ScrollView style={styles.taskList} showsVerticalScrollIndicator={false}>
                                {tasks
                                    .filter((t: any) => t.status === column)
                                    .map(renderTaskCard)}

                                <TouchableOpacity style={styles.addTaskBtn}>
                                    <Plus size={16} color={theme.colors.textMuted} />
                                    <Text style={styles.addTaskTxt}>Add Task</Text>
                                </TouchableOpacity>
                            </ScrollView>
                        </View>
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
    boardContent: {
        paddingHorizontal: theme.spacing.md,
    },
    column: {
        width: 300,
        marginHorizontal: theme.spacing.xs,
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: theme.borderRadius.xl,
        padding: theme.spacing.md,
    },
    columnHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    columnTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginRight: theme.spacing.sm,
    },
    badge: {
        backgroundColor: theme.colors.surface,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    badgeText: {
        fontSize: 12,
        color: theme.colors.textMuted,
        fontWeight: 'bold',
    },
    taskList: {
        flex: 1,
    },
    taskCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    taskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
    },
    taskTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
        flex: 1,
    },
    taskDesc: {
        fontSize: 14,
        color: theme.colors.textMuted,
        marginBottom: theme.spacing.md,
    },
    taskFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: theme.colors.textMuted,
        marginLeft: 4,
    },
    addTaskBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.md,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.lg,
    },
    addTaskTxt: {
        marginLeft: theme.spacing.sm,
        color: theme.colors.textMuted,
        fontSize: 14,
    },
});
