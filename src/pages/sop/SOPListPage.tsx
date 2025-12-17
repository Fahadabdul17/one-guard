import { useEffect, useState } from 'react';
import { useSOPStore } from '@/store/useSOPStore';
import { SOPStatusBadge } from '@/components/sop/SOPStatusBadge';
import { FileText, Plus, Search, Filter } from 'lucide-react';
import { SOPUploadModal } from '@/components/sop/SOPUploadModal';

export function SOPListPage() {
  const { sops, isLoading, fetchSOPs } = useSOPStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  useEffect(() => {
    fetchSOPs();
  }, [fetchSOPs]);

  const filteredSOPs = sops.filter(sop =>
    sop.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">SOP Management</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all Standard Operating Procedures including their title, department, status, and version.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsUploadOpen(true)}
            className="flex items-center justify-center rounded-md bg-plantation-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-plantation-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plantation-600"
          >
            <Plus className="mr-2 h-4 w-4" />
            New SOP
          </button>
        </div>
      </div>

      <SOPUploadModal open={isUploadOpen} setOpen={setIsUploadOpen} />

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-plantation-600 sm:text-sm sm:leading-6"
                placeholder="Search SOPs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
          </div>
          <button className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
              <Filter className="mr-2 h-4 w-4 text-gray-500" />
              Filter
          </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden bg-white shadow sm:rounded-lg">
        {isLoading ? (
             <div className="p-12 flex justify-center text-gray-500">Loading SOPs...</div>
        ) : (
            <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
                <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Title</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Department</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Version</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Last Updated</th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                        <span className="sr-only">Edit</span>
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
                {filteredSOPs.map((sop) => (
                <tr key={sop.id} className="hover:bg-gray-50 transition-colors">
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        <div className="flex items-center">
                            <FileText className="mr-2 h-5 w-5 text-gray-400" />
                            {sop.title}
                        </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{sop.department}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">v{sop.currentVersion}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                        <SOPStatusBadge status={sop.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {new Date(sop.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <a href="#" className="text-plantation-600 hover:text-plantation-900">View<span className="sr-only">, {sop.title}</span></a>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        )}
      </div>
    </div>
  );
}
