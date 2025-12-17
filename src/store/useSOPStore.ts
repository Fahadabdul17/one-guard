import { create } from 'zustand';
import type { SOP, SOPStoreState, SOPStatus } from '@/types/sop';

// Mock Data
const MOCK_SOPS: SOP[] = [
    {
        id: '1',
        title: 'Safety Guidelines for Harvesting',
        description: 'Standard operating procedures for palm oil harvesting safety.',
        category: 'SAFETY',
        currentVersion: '1.2',
        status: 'APPROVED',
        tags: ['safety', 'harvesting', 'field'],
        createdAt: '2025-11-10T10:00:00Z',
        updatedAt: '2025-12-01T14:00:00Z',
        department: 'Operations',
        versions: [
            {
                id: 'v1.2',
                version: '1.2',
                fileUrl: '#',
                createdAt: '2025-12-01T14:00:00Z',
                createdBy: '1',
                status: 'APPROVED'
            }
        ]
    },
    {
        id: '2',
        title: 'Fertilizer Application Process',
        description: 'Protocols for applying fertilizers efficiently.',
        category: 'PLANTING',
        currentVersion: '2.0',
        status: 'PENDING_APPROVAL',
        tags: ['fertilizer', 'planting'],
        createdAt: '2025-12-05T09:00:00Z',
        updatedAt: '2025-12-10T11:00:00Z',
        department: 'Agronomy',
        versions: [
             {
                id: 'v2.0',
                version: '2.0',
                fileUrl: '#',
                createdAt: '2025-12-10T11:00:00Z',
                createdBy: '1',
                status: 'PENDING_APPROVAL'
            }
        ]
    }
];

export const useSOPStore = create<SOPStoreState>((set) => ({
    sops: [],
    isLoading: false,
    error: null,

    fetchSOPs: async () => {
        set({ isLoading: true });
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        set({ sops: MOCK_SOPS, isLoading: false });
    },

    addSOP: async (newSOPData) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const newSOP: SOP = {
            id: Math.random().toString(36).substr(2, 9),
            ...newSOPData,
            versions: [
                {
                    id: 'v1.0',
                    version: '1.0',
                    fileUrl: '#',
                    createdAt: new Date().toISOString(),
                    createdBy: '1', // Mock user ID
                    status: 'DRAFT'
                }
            ],
            currentVersion: '1.0',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            status: 'DRAFT'
        };

        set((state) => ({ 
            sops: [newSOP, ...state.sops],
            isLoading: false 
        }));
    },

    updateStatus: async (id, status: SOPStatus) => {
        set((state) => ({
            sops: state.sops.map(s => 
                s.id === id ? { ...s, status } : s
            )
        }));
    }
}));
