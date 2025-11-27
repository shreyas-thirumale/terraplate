import { MenuData, UserSelection } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export const getMenu = async (): Promise<MenuData> => {
    try {
        const response = await fetch(`${API_BASE_URL}/menu/today`, {
            headers: {
                'Accept': 'application/json',
            },
        });
        
        if (!response.ok) {
            throw new Error(`Failed to fetch menu: ${response.status} ${response.statusText}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching menu:', error);
        throw error;
    }
};

export const saveSelection = async (selection: UserSelection): Promise<void> => {
    try {
        const response = await fetch(`${API_BASE_URL}/user-selection`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(selection),
        });
        
        if (!response.ok) {
            throw new Error(`Failed to save selection: ${response.status} ${response.statusText}`);
        }
    } catch (error) {
        console.error('Error saving selection:', error);
        throw error;
    }
};
