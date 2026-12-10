import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView, TextInput } from 'react-native';
import { useWorkspace } from '../../context/WorkspaceContext.js';
import { theme } from '../../theme/theme.js';
import { Check, Folder, Plus, Search, X } from 'lucide-react-native';
import { BlurView } from 'expo-blur';

export default function WorkspaceSwitcher({ visible, onClose }: { visible: boolean; onClose: () => void }) {
    const { workspaces, currentWorkspace, setCurrentWorkspace } = useWorkspace();
    const [search, setSearch] = useState('');

    const filteredWorkspaces = workspaces.filter(w =>
        w.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = async (workspace: any) => {
        await setCurrentWorkspace(workspace);
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableOpacity
                activeOpacity={1}
                style={styles.overlay}
                onPress={onClose}
            >
                <BlurView intensity={30} style={styles.contentContainer}>
                    <View style={styles.header}>
                        <Text style={styles.title}>All Workspaces</Text>
                        <TouchableOpacity onPress={onClose}>
                            <X size={20} color={theme.colors.textMuted} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchBar}>
                        <Search size={18} color={theme.colors.textMuted} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search workspaces..."
                            placeholderTextColor={theme.colors.textMuted}
                            value={search}
                            onChangeText={setSearch}
                        />
                    </View>

                    <ScrollView style={styles.list}>
                        {filteredWorkspaces.map(workspace => (
                            <TouchableOpacity
                                key={workspace._id}
                                style={[
                                    styles.item,
                                    currentWorkspace?._id === workspace._id && styles.activeItem
                                ]}
                                onPress={() => handleSelect(workspace)}
                            >
                                <View style={styles.itemLeft}>
                                    <View style={[styles.iconContainer, { backgroundColor: currentWorkspace?._id === workspace._id ? theme.colors.primary : theme.colors.surface }]}>
                                        <Folder size={16} color="white" />
                                    </View>
                                    <Text style={styles.itemName}>{workspace.name}</Text>
                                </View>
                                {currentWorkspace?._id === workspace._id && (
                                    <Check size={18} color={theme.colors.primary} />
                                )}
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <TouchableOpacity style={styles.createBtn} onPress={() => {/* Open Create Modal */ }}>
                        <Plus size={18} color={theme.colors.primary} />
                        <Text style={styles.createBtnText}>Create New Workspace</Text>
                    </TouchableOpacity>
                </BlurView>
            </TouchableOpacity>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.xl,
    },
    contentContainer: {
        width: '100%',
        maxHeight: '70%',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.spacing.lg,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        marginBottom: theme.spacing.md,
    },
    searchInput: {
        flex: 1,
        marginLeft: theme.spacing.sm,
        color: theme.colors.text,
        height: 40,
    },
    list: {
        marginBottom: theme.spacing.md,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.xs,
    },
    activeItem: {
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.sm,
    },
    itemName: {
        fontSize: 16,
        color: theme.colors.text,
    },
    createBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        marginTop: theme.spacing.sm,
    },
    createBtnText: {
        marginLeft: theme.spacing.sm,
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.primary,
    },
});
