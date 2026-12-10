import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuth } from '../../src/context/AuthContext';
import { useWorkspace } from '../../src/context/WorkspaceContext';
import { theme } from '../../src/theme/theme';
import { Search, LogOut, Plus, Folder, Bell, Layout } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import WorkspaceSwitcher from '../../src/components/workspaces/WorkspaceSwitcher';
import CreateWorkspaceModal from '../../src/components/workspaces/CreateWorkspaceModal';
import TasksWidget from '../../src/components/dashboard/TasksWidget';
import HabitsWidget from '../../src/components/dashboard/HabitsWidget';
import GlobalSearch from '../../src/components/search/GlobalSearch';

export default function HomeScreen() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const { currentWorkspace, fetchWorkspaces } = useWorkspace();
    const [isSwitcherVisible, setIsSwitcherVisible] = useState(false);
    const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
    const [isSearchVisible, setIsSearchVisible] = useState(false);

    useEffect(() => {
        fetchWorkspaces();
    }, []);

    const openSwitcher = () => setIsSwitcherVisible(true);
    const openCreateModal = () => {
        setIsSwitcherVisible(false);
        setIsCreateModalVisible(true);
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[theme.colors.background, theme.colors.surface]}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View>
                        <TouchableOpacity onPress={() => router.push('/(main)/profile')}>
                            <Text style={styles.greeting}>Hello, {user?.name || 'User'}</Text>
                            <Text style={styles.subGreeting}>Let's make today productive.</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.headerBtns}>
                        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/(main)/templates')}>
                            <Layout size={20} color={theme.colors.text} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.headerBtn} onPress={() => setIsSearchVisible(true)}>
                            <Search size={22} color={theme.colors.text} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/(main)/notifications')}>
                            <Bell size={22} color={theme.colors.text} />
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.headerBtn, styles.logoutBtn]} onPress={logout}>
                            <LogOut size={20} color={theme.colors.error} />
                        </TouchableOpacity>
                    </View>
                </View>



                <Animated.View
                    style={[styles.workspaceCard, theme.shadows.lg]}
                    entering={FadeInDown.delay(100).duration(1000).springify()}
                >
                    <LinearGradient
                        colors={theme.gradients.surface as [string, string, ...string[]]}
                        style={styles.workspaceGradient}
                    >
                        <View style={styles.workspaceHeader}>
                            <Folder size={20} color={theme.colors.primary} />
                            <Text style={styles.workspaceTitle}>
                                {currentWorkspace?.name || 'No Workspace Selected'}
                            </Text>
                        </View>
                        <TouchableOpacity style={styles.changeWorkspaceBtn} onPress={openSwitcher}>
                            <Text style={styles.changeWorkspaceText}>Switch Workspace</Text>
                        </TouchableOpacity>
                    </LinearGradient>
                </Animated.View>

                <Animated.View
                    style={styles.statsContainer}
                    entering={FadeInDown.delay(300).duration(1000).springify()}
                >
                    <Text style={styles.sectionTitle}>Overview</Text>
                    <TasksWidget />
                    <HabitsWidget />
                </Animated.View>

                <TouchableOpacity style={[styles.fab, theme.shadows.lg]}>
                    <LinearGradient
                        colors={theme.gradients.primary as [string, string, ...string[]]}
                        style={styles.fabGradient}
                    >
                        <Plus size={24} color="white" />
                    </LinearGradient>
                </TouchableOpacity>
            </ScrollView >

            <WorkspaceSwitcher
                visible={isSwitcherVisible}
                onClose={() => setIsSwitcherVisible(false)}
                // @ts-ignore
                onCreateNew={openCreateModal}
            />
            <CreateWorkspaceModal
                visible={isCreateModalVisible}
                onClose={() => setIsCreateModalVisible(false)}
            />
            <GlobalSearch
                isVisible={isSearchVisible}
                onClose={() => setIsSearchVisible(false)}
            />
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        paddingTop: 60,
        paddingBottom: 100,
        paddingHorizontal: theme.spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    headerBtns: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    headerBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    subGreeting: {
        fontSize: 14,
        color: theme.colors.textMuted,
        marginTop: 4,
    },
    logoutBtn: {
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    workspaceCard: {
        borderRadius: theme.borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: theme.spacing.xl,
    },
    workspaceGradient: {
        padding: theme.spacing.lg,
    },
    workspaceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    workspaceTitle: {
        marginLeft: theme.spacing.sm,
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    changeWorkspaceBtn: {
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        padding: theme.spacing.sm,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
    },
    changeWorkspaceText: {
        color: theme.colors.primary,
        fontWeight: '600',
    },
    statsContainer: {
        marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    fabGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
