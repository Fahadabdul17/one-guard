import clsx from 'clsx';
import type { SOPStatus } from '@/types/sop';

const STATUS_Styles: Record<SOPStatus, string> = {
    DRAFT: 'bg-gray-100 text-gray-800',
    PENDING_APPROVAL: 'bg-yellow-100 text-yellow-800',
    APPROVED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
    ARCHIVED: 'bg-gray-100 text-gray-500',
};

export function SOPStatusBadge({ status }: { status: SOPStatus }) {
    return (
        <span className={clsx(
            STATUS_Styles[status],
            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium'
        )}>
            {status.replace('_', ' ')}
        </span>
    );
}
