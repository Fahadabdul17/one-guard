import { Fragment, useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Menu, Transition } from '@headlessui/react';
import { LogOut, User as UserIcon, Menu as MenuIcon } from 'lucide-react';
import clsx from 'clsx';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
  };

  return (
    <header className="sticky top-0 z-10 flex h-24 flex-shrink-0 border-b border-gray-100 bg-white shadow-sm">
      <div className="flex flex-1 justify-between px-4 sm:px-6 lg:px-8 items-center">
        
        {/* Left: Title & Subtitle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="text-gray-500 focus:outline-none lg:hidden"
            onClick={onMenuClick}
          >
            <span className="sr-only">Open sidebar</span>
            <MenuIcon className="h-6 w-6" />
          </button>
          
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
            <p className="text-sm text-gray-500 font-medium">Selamat Datang di SIAGA PTPN</p>
          </div>
        </div>

        {/* Center: Date Time Pill (Hidden on mobile) */}
        <div className="hidden md:flex items-center">
            <div className="px-6 py-2 bg-gray-50 rounded-2xl border border-gray-200">
                <span className="text-sm font-medium text-gray-400 tracking-wide">
                    {formatDate(currentDate)} <span className="mx-2">|</span> {formatTime(currentDate)}
                </span>
            </div>
        </div>

        {/* Right: Profile */}
        <div className="flex items-center ml-4 md:ml-6">
          <Menu as="div" className="relative ml-3">
            <div>
              <Menu.Button className="flex items-center max-w-xs rounded-full bg-white text-sm focus:outline-none">
                <span className="sr-only">Open user menu</span>
                
                <div className="hidden sm:flex flex-col items-end mr-3">
                    <span className="text-sm font-bold text-gray-900">{user?.name || 'Monica Novayanti'}</span>
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-plantation-900 rounded-md">
                        <UserIcon className="h-3 w-3 text-white" />
                        <span className="text-[10px] font-medium text-white uppercase tracking-wider">{user?.role || 'Head of Administrator'}</span>
                    </div>
                </div>

                {user?.avatar ? (
                    <img className="h-12 w-12 rounded-full border-2 border-gray-100 p-0.5" src={user.avatar} alt="" />
                ) : (
                    <div className="h-12 w-12 rounded-full bg-plantation-100 flex items-center justify-center text-plantation-700 border-2 border-plantation-50">
                        <UserIcon className="h-6 w-6" />
                    </div>
                )}
              </Menu.Button>
            </div>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <Menu.Item>
                  {({ active }) => (
                    <button
                        onClick={logout}
                        className={clsx(
                            active ? 'bg-gray-100' : '',
                            'block w-full px-4 py-2 text-left text-sm text-gray-700 flex items-center'
                        )}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign out
                    </button>
                  )}
                </Menu.Item>
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  );
}
