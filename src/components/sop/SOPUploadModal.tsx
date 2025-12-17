import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSOPStore } from '@/store/useSOPStore';

const sopSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  department: z.string().min(1, 'Department is required'),
  category: z.enum(['HARVESTING', 'PLANTING', 'SAFETY', 'HR', 'LEGAL']),
});

type SOPFormValues = z.infer<typeof sopSchema>;

interface SOPUploadModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function SOPUploadModal({ open, setOpen }: SOPUploadModalProps) {
  const { addSOP } = useSOPStore();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SOPFormValues>({
    resolver: zodResolver(sopSchema),
  });

  const onSubmit = async (data: SOPFormValues) => {
    try {
        await addSOP({
            ...data,
            tags: [],
            status: 'DRAFT',
            currentVersion: '1.0'
        });
        setOpen(false);
        reset();
    } catch (error) {
        console.error('Failed to add SOP', error);
    }
  };

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
                  <button
                    type="button"
                    className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none"
                    onClick={() => setOpen(false)}
                  >
                    <span className="sr-only">Close</span>
                    <X className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>
                
                <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                  <Dialog.Title as="h3" className="text-base font-semibold leading-6 text-gray-900">
                    Upload New SOP
                  </Dialog.Title>
                  <div className="mt-4">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 text-left">Title</label>
                            <input
                                {...register('title')}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-plantation-500 focus:ring-plantation-500 sm:text-sm border p-2"
                            />
                            {errors.title && <p className="text-red-500 text-xs text-left">{errors.title.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 text-left">Department</label>
                            <input
                                {...register('department')}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-plantation-500 focus:ring-plantation-500 sm:text-sm border p-2"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 text-left">Category</label>
                             <select
                                {...register('category')}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-plantation-500 focus:ring-plantation-500 sm:text-sm border p-2"
                            >
                                <option value="HARVESTING">Harvesting</option>
                                <option value="PLANTING">Planting</option>
                                <option value="SAFETY">Safety</option>
                                <option value="HR">HR</option>
                                <option value="LEGAL">Legal</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 text-left">Description</label>
                            <textarea
                                {...register('description')}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-plantation-500 focus:ring-plantation-500 sm:text-sm border p-2"
                                rows={3}
                            />
                            {errors.description && <p className="text-red-500 text-xs text-left">{errors.description.message}</p>}
                        </div>

                        <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex w-full justify-center rounded-md bg-plantation-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-plantation-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plantation-600 sm:col-start-2 disabled:opacity-50"
                            >
                                {isSubmitting ? 'Uploading...' : 'Upload'}
                            </button>
                            <button
                                type="button"
                                className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0"
                                onClick={() => setOpen(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
