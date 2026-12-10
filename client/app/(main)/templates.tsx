import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import { theme } from '../../src/theme/theme.js';
import apiClient from '../../src/api/client.js';
import { Plus, Layout, Copy, Trash2, ChevronRight } from 'lucide-react-native';

export default function TemplatesScreen() {
    const [templates, setTemplates] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchTemplates();
    }, []);

    const fetchTemplates = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get('/templates');
            setTemplates(response.data);
        } catch (error) {
            console.error('Error fetching templates:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const renderTemplate = ({ item }: { item: any }) => (
        <TouchableOpacity style={styles.templateCard}>
            <View style={styles.iconContainer}>
                <Layout size={24} color={theme.colors.primary} />
            </View>
            <View style={styles.templateInfo}>
                <Text style={styles.templateName}>{item.name}</Text>
                <Text style={styles.templateType}>{item.type} • {item.category}</Text>
            </View>
            <TouchableOpacity style={styles.applyBtn}>
                <Copy size={18} color={theme.colors.textMuted} />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Templates</Text>
                <TouchableOpacity style={styles.addBtn}>
                    <Plus size={20} color="white" />
                </TouchableOpacity>
            </View>

            <Text style={styles.subtitle}>Reusable patterns for your workspace</Text>

            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={templates}
                    renderItem={renderTemplate}
                    keyExtractor={item => item._id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Layout size={48} color={theme.colors.border} />
                            <Text style={styles.emptyText}>No templates yet. Save a task or habit as a template to see it here.</Text>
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
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.textMuted,
        paddingHorizontal: theme.spacing.lg,
        marginTop: 4,
        marginBottom: theme.spacing.xl,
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
    listContent: {
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: 100,
    },
    templateCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    templateInfo: {
        flex: 1,
    },
    templateName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    templateType: {
        fontSize: 13,
        color: theme.colors.textMuted,
        marginTop: 2,
    },
    applyBtn: {
        padding: 8,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
        paddingHorizontal: 40,
    },
    emptyText: {
        color: theme.colors.textMuted,
        textAlign: 'center',
        marginTop: 16,
        lineHeight: 22,
    },
});
