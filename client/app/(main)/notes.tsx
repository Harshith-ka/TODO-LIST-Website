import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { theme } from '../../src/theme/theme.js';
import { useWorkspace } from '../../src/context/WorkspaceContext.js';
import apiClient from '../../src/api/client.js';
import { Plus, Search, Pin, Tag } from 'lucide-react-native';

export default function NotesScreen() {
    const { currentWorkspace } = useWorkspace();
    const [notes, setNotes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (currentWorkspace) {
            fetchNotes();
        }
    }, [currentWorkspace]);

    const fetchNotes = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get('/notes');
            setNotes(response.data);
        } catch (error) {
            console.error('Error fetching notes:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const renderNote = ({ item }: { item: any }) => (
        <TouchableOpacity style={[styles.noteCard, { borderLeftColor: item.color || theme.colors.primary }]}>
            <View style={styles.noteHeader}>
                <Text style={styles.noteTitle} numberOfLines={1}>{item.title}</Text>
                {item.pinned && <Pin size={14} color={theme.colors.primary} />}
            </View>
            <Text style={styles.notePreview} numberOfLines={3}>{item.content}</Text>
            <View style={styles.noteFooter}>
                <Text style={styles.noteDate}>
                    {new Date(item.updatedAt).toLocaleDateString()}
                </Text>
                {item.tags?.length > 0 && (
                    <View style={styles.tagBadge}>
                        <Tag size={10} color={theme.colors.textMuted} />
                        <Text style={styles.tagText}>{item.tags[0]}</Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Notes</Text>
                <TouchableOpacity style={styles.addBtn}>
                    <Plus size={20} color="white" />
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <Search size={20} color={theme.colors.textMuted} />
                <Text style={styles.searchPlaceholder}>Search notes...</Text>
            </View>

            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={notes}
                    renderItem={renderNote}
                    keyExtractor={item => item._id}
                    numColumns={2}
                    contentContainerStyle={styles.listContent}
                    columnWrapperStyle={styles.columnWrapper}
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
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        marginHorizontal: theme.spacing.lg,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.xl,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    searchPlaceholder: {
        color: theme.colors.textMuted,
        marginLeft: theme.spacing.sm,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: 100, // For tab bar
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    noteCard: {
        width: '48%',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderLeftWidth: 4,
    },
    noteHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
    },
    noteTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
        flex: 1,
        marginRight: 4,
    },
    notePreview: {
        fontSize: 13,
        color: theme.colors.textMuted,
        lineHeight: 18,
        marginBottom: theme.spacing.md,
    },
    noteFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    noteDate: {
        fontSize: 11,
        color: theme.colors.textMuted,
    },
    tagBadge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    tagText: {
        fontSize: 11,
        color: theme.colors.textMuted,
        marginLeft: 2,
    },
});
