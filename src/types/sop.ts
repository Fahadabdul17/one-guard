export type SOPStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'ARCHIVED';
export type SOPCategory = 'HARVESTING' | 'PLANTING' | 'SAFETY' | 'HR' | 'LEGAL';

export interface SOPVersion {
    id: string;
    version: string;
    fileUrl: string; // Mock URL
    createdAt: string;
    createdBy: string; // User ID
    status: SOPStatus;
    comments?: string;
}

export interface SOP {
    id: string;
    title: string;
    description: string;
    category: SOPCategory;
    currentVersion: string; // e.g., '1.0'
    versions: SOPVersion[];
    status: SOPStatus; // Aggregate status of current version
    tags: string[];
    createdAt: string;
    updatedAt: string;
    department: string;
}

export interface SOPStoreState {
    sops: SOP[];
    isLoading: boolean;
    error: string | null;
    fetchSOPs: () => Promise<void>;
    addSOP: (sop: Omit<SOP, 'id' | 'createdAt' | 'updatedAt' | 'versions'>) => Promise<void>;
    updateStatus: (id: string, status: SOPStatus) => Promise<void>;
}
