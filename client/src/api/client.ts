import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_BASE_URL = 'http://192.168.1.100:5000/api'; // Replace with your computer's local IP or dev server URL

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync('userToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    const workspaceId = await SecureStore.getItemAsync('currentWorkspaceId');
    if (workspaceId) {
        config.headers['x-workspace-id'] = workspaceId;
    }

    return config;
});

export default apiClient;
