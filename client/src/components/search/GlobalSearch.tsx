import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { theme } from '../../theme/theme.js';
import { Search, X, CheckSquare, Flame, FileText } from 'lucide-react-native';
import apiClient from '../../api/client.js';

interface GlobalSearchProps {
    isVisible: boolean;
    onClose: () => void;
}

export default function GlobalSearch({ isVisible, onClose }: GlobalSearchProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (query.trim()) {
                handleSearch();
            } else {
                setResults(null);
            }
        }, 500);

        return () => clearTimeout(delayDebounce);
    }, [query]);

    const handleSearch = async () => {
        setIsLoading(true);
        try {
            const response = await apiClient.get(`/search?q=${query}`);
            setResults(response.data);
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const renderItem = (item: any, type: string) => {
        const Icon = type === 'task' ? CheckSquare : type === 'habit' ? Flame : FileText;
        return (
            <TouchableOpacity style={styles.resultItem} onPress={onClose}>
                <View style={[styles.iconBox, { backgroundColor: type === 'task' ? 'rgba(79, 70, 229, 0.1)' : type === 'habit' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)' }]}>
                    <Icon size={18} color={type === 'task' ? theme.colors.primary : type === 'habit' ? theme.colors.warning : theme.colors.success} />
                </View>
                <View style={styles.itemInfo}>
                    <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.itemType}>{type.toUpperCase()}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <Modal visible={isVisible} animationType="slide" transparent>
            <View style={styles.container}>
                <View style={styles.header}>
                    <View style={styles.searchBar}>
                        <Search size={20} color={theme.colors.textMuted} />
                        <TextInput
                            style={styles.input}
                            placeholder="Search everything..."
                            placeholderTextColor={theme.colors.textMuted}
                            value={query}
                            onChangeText={setQuery}
                            autoFocus
                        />
                        {query ? (
                            <TouchableOpacity onPress={() => setQuery('')}>
                                <X size={20} color={theme.colors.textMuted} />
                            </TouchableOpacity>
                        ) : null}
                    </View>
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                        <Text style={styles.closeText}>Cancel</Text>
                    </TouchableOpacity>
                </View>

                {isLoading ? (
                    <ActivityIndicator style={{ marginTop: 40 }} color={theme.colors.primary} />
                ) : (
                    <ScrollView contentContainerStyle={styles.resultsList}>
                        {results && (
                            <>
                                {results.tasks.length > 0 && (
                                    <View style={styles.section}>
                                        <Text style={styles.sectionTitle}>Tasks</Text>
                                        {results.tasks.map((t: any) => renderItem(t, 'task'))}
                                    </View>
                                )}
                                {results.habits.length > 0 && (
                                    <View style={styles.section}>
                                        <Text style={styles.sectionTitle}>Habits</Text>
                                        {results.habits.map((h: any) => renderItem(h, 'habit'))}
                                    </View>
                                )}
                                {results.notes.length > 0 && (
                                    <View style={styles.section}>
                                        <Text style={styles.sectionTitle}>Notes</Text>
                                        {results.notes.map((n: any) => renderItem(n, 'note'))}
                                    </View>
                                )}
                            </>
                        )}
                        {results && results.tasks.length === 0 && results.habits.length === 0 && results.notes.length === 0 && (
                            <Text style={styles.noResults}>No matches found</Text>
                        )}
                    </ScrollView>
                )}
            </View>
        </Modal>
    );
}

import { ScrollView } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingTop: 50,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.md,
        gap: 12,
        marginBottom: theme.spacing.md,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        paddingHorizontal: theme.spacing.md,
        borderRadius: theme.borderRadius.full,
        height: 48,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    input: {
        flex: 1,
        color: theme.colors.text,
        marginLeft: theme.spacing.sm,
        fontSize: 16,
    },
    closeBtn: {
        paddingHorizontal: 8,
    },
    closeText: {
        color: theme.colors.primary,
        fontWeight: '600',
    },
    resultsList: {
        padding: theme.spacing.md,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: theme.colors.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: theme.spacing.md,
        marginLeft: 4,
    },
    resultItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    itemInfo: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 16,
        color: theme.colors.text,
        fontWeight: '500',
    },
    itemType: {
        fontSize: 10,
        color: theme.colors.textMuted,
        marginTop: 2,
    },
    noResults: {
        color: theme.colors.textMuted,
        textAlign: 'center',
        marginTop: 40,
    }
});
