import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useWorkspace } from '../../context/WorkspaceContext.js';
import { theme } from '../../theme/theme.js';
import { X, Layout } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import apiClient from '../../api/client.js';

export default function CreateWorkspaceModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const { fetchWorkspaces } = useWorkspace();

    const handleCreate = async () => {
        if (!name) {
            setError('Please enter a workspace name');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            await apiClient.post('/workspaces', { name });
            await fetchWorkspaces();
            setName('');
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create workspace');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <BlurView intensity={30} style={styles.contentContainer}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    >
                        <View style={styles.header}>
                            <View style={styles.headerTitleContainer}>
                                <Layout size={24} color={theme.colors.primary} />
                                <Text style={styles.title}>New Workspace</Text>
                            </View>
                            <TouchableOpacity onPress={onClose}>
                                <X size={24} color={theme.colors.textMuted} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.description}>
                            Workspaces help you organize different projects, teams, or life areas.
                        </Text>

                        {error ? <Text style={styles.errorText}>{error}</Text> : null}

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="e.g. Work, Personal, Side Project"
                                placeholderTextColor={theme.colors.textMuted}
                                value={name}
                                onChangeText={setName}
                                autoFocus
                            />
                        </View>

                        <TouchableOpacity
                            style={[styles.button, isLoading && styles.buttonDisabled]}
                            onPress={handleCreate}
                            disabled={isLoading}
                        >
                            <Text style={styles.buttonText}>
                                {isLoading ? 'Creating...' : 'Create Workspace'}
                            </Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </BlurView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    contentContainer: {
        backgroundColor: theme.colors.surface,
        borderTopLeftRadius: theme.borderRadius.xl,
        borderTopRightRadius: theme.borderRadius.xl,
        borderWidth: 1,
        borderColor: theme.colors.border,
        padding: theme.spacing.lg,
        paddingBottom: theme.spacing.xl * 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginLeft: theme.spacing.sm,
    },
    description: {
        fontSize: 14,
        color: theme.colors.textMuted,
        marginBottom: theme.spacing.xl,
    },
    inputGroup: {
        marginBottom: theme.spacing.xl,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        color: theme.colors.text,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    button: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        alignItems: 'center',
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    errorText: {
        color: theme.colors.error,
        marginBottom: theme.spacing.md,
        textAlign: 'center',
    },
});
