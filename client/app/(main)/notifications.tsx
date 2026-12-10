import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { theme } from '../../src/theme/theme';
import apiClient from '../../src/api/client';
import { Bell, Check, Trash2, Clock } from 'lucide-react-native';
import { useNotification } from '../../src/context/NotificationContext';

export default function NotificationsScreen() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { showNotification } = useNotification();

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get('/notifications');
            setNotifications(response.data);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const markAsRead = async (id: string) => {
        try {
            await apiClient.patch(`/notifications/${id}/read`);
            setNotifications(notifications.map((n: any) => n._id === id ? { ...n, isRead: true } : n));
        } catch (error) {
            showNotification('Failed to mark as read', 'error');
        }
    };

    const clearAll = async () => {
        try {
            await apiClient.delete('/notifications');
            setNotifications([]);
            showNotification('Notifications cleared', 'success');
        } catch (error) {
            showNotification('Failed to clear notifications', 'error');
        }
    };

    const renderItem = ({ item }: { item: any }) => (
        <View style={[styles.notificationCard, !item.isRead && styles.unreadCard]}>
            <View style={styles.contentRow}>
                <View style={[styles.typeIcon, { backgroundColor: item.isRead ? 'rgba(0,0,0,0.05)' : theme.colors.primary + '20' }]}>
                    <Bell size={18} color={item.isRead ? theme.colors.textMuted : theme.colors.primary} />
                </View>
                <View style={styles.textContainer}>
                    <Text style={[styles.itemTitle, !item.isRead && styles.unreadText]}>{item.title}</Text>
                    <Text style={styles.itemMessage}>{item.message}</Text>
                    <View style={styles.timeRow}>
                        <Clock size={12} color={theme.colors.textMuted} />
                        <Text style={styles.timeText}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                    </View>
                </View>
                {!item.isRead && (
                    <TouchableOpacity onPress={() => markAsRead(item._id)} style={styles.readBtn}>
                        <Check size={16} color={theme.colors.success} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Notifications</Text>
                {notifications.length > 0 && (
                    <TouchableOpacity onPress={clearAll}>
                        <Trash2 size={20} color={theme.colors.error} />
                    </TouchableOpacity>
                )}
            </View>

            {isLoading ? (
                <ActivityIndicator style={{ marginTop: 40 }} color={theme.colors.primary} />
            ) : (
                <FlatList
                    data={notifications}
                    renderItem={renderItem}
                    keyExtractor={item => item._id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Bell size={48} color={theme.colors.border} />
                            <Text style={styles.emptyText}>No notifications yet.</Text>
                        </View>
                    }
                />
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
        marginBottom: theme.spacing.xl,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    listContent: {
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: 40,
    },
    notificationCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    unreadCard: {
        borderColor: theme.colors.primary + '40',
        backgroundColor: theme.colors.primary + '05',
    },
    contentRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    typeIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 16,
        color: theme.colors.text,
        fontWeight: '500',
    },
    unreadText: {
        fontWeight: '700',
    },
    itemMessage: {
        fontSize: 14,
        color: theme.colors.textMuted,
        marginTop: 2,
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 4,
    },
    timeText: {
        fontSize: 12,
        color: theme.colors.textMuted,
    },
    readBtn: {
        padding: 8,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: theme.colors.textMuted,
        marginTop: 16,
    }
});
