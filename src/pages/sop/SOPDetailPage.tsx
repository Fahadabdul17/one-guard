import { useParams } from 'react-router-dom';
import { useSOPStore } from '@/store/useSOPStore';
import { SOPStatusBadge } from '@/components/sop/SOPStatusBadge';
import { Check, X, FileText, History, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import type { SOPStatus } from '@/types/sop';

export function SOPDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { sops, updateStatus } = useSOPStore();
  const { user } = useAuth();

  const sop = sops.find(s => s.id === id);

  if (!sop) {
    return <div>SOP not found</div>;
  }

  const handleApproval = async (status: SOPStatus) => {
    if (id) {
        await updateStatus(id, status);
    }
  };

  return (
    <div className="space-y-6">
      <div className="md:flex md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            {sop.title}
          </h2>
          <div className="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6">
            <div className="mt-2 flex items-center text-sm text-gray-500">
                <FileText className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400" />
                Version {sop.currentVersion}
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-500">
                <User className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400" />
                {sop.department}
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-shrink-0 md:ml-4 md:mt-0">
          <SOPStatusBadge status={sop.status} />
        </div>
      </div>

      {/* Main Content & Versions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-base font-semibold leading-6 text-gray-900">Description</h3>
                    <div className="mt-2 max-w-xl text-sm text-gray-500">
                        <p>{sop.description}</p>
                    </div>
                </div>
            </div>

            {/* Approval Actions (Only for Admin/Legal) */}
            {user?.role !== 'VIEWER' && sop.status === 'PENDING_APPROVAL' && (
                <div className="bg-white shadow sm:rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                        <h3 className="text-base font-semibold leading-6 text-gray-900">Approval Workflow</h3>
                        <div className="mt-5 flex gap-4">
                            <button
                                onClick={() => handleApproval('APPROVED')}
                                className="inline-flex items-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-500"
                            >
                                <Check className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />
                                Approve
                            </button>
                            <button
                                onClick={() => handleApproval('REJECTED')}
                                className="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500"
                            >
                                <X className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />
                                Reject
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>

        <div className="lg:col-span-1">
            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-base font-semibold leading-6 text-gray-900 flex items-center">
                        <History className="mr-2 h-5 w-5 text-gray-400" />
                        Version History
                    </h3>
                    <ul role="list" className="mt-4 divide-y divide-gray-200">
                        {sop.versions.map((version) => (
                            <li key={version.id} className="py-4">
                                <div className="flex space-x-3">
                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-sm font-medium">v{version.version}</h3>
                                            <p className="text-sm text-gray-500">{new Date(version.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <p className="text-sm text-gray-500">Status: {version.status}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
