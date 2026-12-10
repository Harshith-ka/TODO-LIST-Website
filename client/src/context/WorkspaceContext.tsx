import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import apiClient from '../api/client';

interface Workspace {
    _id: string;
    name: string;
    owner: string;
    members: any[];
    inviteCode: string;
}

interface WorkspaceContextType {
    workspaces: Workspace[];
    currentWorkspace: Workspace | null;
    isLoading: boolean;
    setCurrentWorkspace: (workspace: Workspace | null) => Promise<void>;
    fetchWorkspaces: () => Promise<void>;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
    const [currentWorkspace, setCurrentWorkspaceState] = useState<Workspace | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchWorkspaces = async () => {
        try {
            const response = await apiClient.get('/workspaces');
            setWorkspaces(response.data);

            // Auto-select first workspace if none selected or if previously selected one is gone
            const storedId = await SecureStore.getItemAsync('currentWorkspaceId');
            const foundSelected = response.data.find((w: Workspace) => w._id === storedId);

            if (foundSelected) {
                setCurrentWorkspaceState(foundSelected);
            } else if (response.data.length > 0) {
                await setCurrentWorkspace(response.data[0]);
            }
        } catch (error) {
            console.error('Error fetching workspaces:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const setCurrentWorkspace = async (workspace: Workspace | null) => {
        setCurrentWorkspaceState(workspace);
        if (workspace) {
            await SecureStore.setItemAsync('currentWorkspaceId', workspace._id);
        } else {
            await SecureStore.deleteItemAsync('currentWorkspaceId');
        }
    };

    return (
        <WorkspaceContext.Provider
            value={{
                workspaces,
                currentWorkspace,
                isLoading,
                setCurrentWorkspace,
                fetchWorkspaces,
            }}
        >
            {children}
        </WorkspaceContext.Provider>
    );
};

export const useWorkspace = () => {
    const context = useContext(WorkspaceContext);
    if (context === undefined) {
        throw new Error('useWorkspace must be used within a WorkspaceProvider');
    }
    return context;
};
