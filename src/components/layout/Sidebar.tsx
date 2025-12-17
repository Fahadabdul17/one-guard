import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { clsx } from 'clsx';
import { 
    LayoutDashboard, 
    BarChart3, 
    AlertTriangle, 
    FileBarChart, 
    Users, 
    Database, 
    TreePine, 
    Settings, 
    LogOut, 
    HelpCircle
} from 'lucide-react';
import type { Role } from '@/types/auth';
import hukumLogo from '../../assets/hukum-logo.png';

interface SidebarProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

interface NavItem {
    name: string;
    href: string;
    icon: any;
    roles?: Role[];
    secondary?: boolean;
}

const mainNavigation: NavItem[] = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Operational Monitoring', href: '/dashboard/monitoring', icon: BarChart3 },
    { name: 'Manajemen Insiden', href: '/dashboard/incidents', icon: AlertTriangle },
    { name: 'Analitik & Laporan', href: '/dashboard/analytics', icon: FileBarChart },
    { name: 'Personil Tim Keamanan', href: '/dashboard/personnel', icon: Users },
];

const masterDataNavigation: NavItem[] = [
    { name: 'Data Kebun/ Unit', href: '/dashboard/units', icon: TreePine },
    { name: 'Data Aset', href: '/dashboard/assets', icon: Database },
    { name: 'Data User', href: '/dashboard/users', icon: Users, roles: ['ADMIN'] },
    { name: 'Pengaturan', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar({ open, setOpen }: SidebarProps) {
    const location = useLocation();
    const { user, logout } = useAuth(); // Assuming logout exists in context

    const renderNavItem = (item: NavItem) => {
        const isActive = location.pathname === item.href;
        return (
            <Link
                key={item.name}
                to={item.href}
                className={clsx(
                    isActive
                        ? 'bg-emerald-800/80 text-white border-l-4 border-emerald-400'
                        : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white',
                    'group flex items-center px-4 py-3 text-sm font-medium transition-colors duration-200'
                )}
            >
                <item.icon
                    className={clsx(
                        isActive ? 'text-emerald-400' : 'text-zinc-500 group-hover:text-zinc-300',
                        'mr-3 h-5 w-5 flex-shrink-0'
                    )}
                    aria-hidden="true"
                />
                {item.name}
            </Link>
        );
    };

    return (
        <>
            {/* Mobile Sidebar Overlay */}
            <div 
                className={clsx(
                    "fixed inset-0 z-20 bg-black/80 backdrop-blur-sm transition-opacity lg:hidden",
                    open ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setOpen(false)}
            />

            {/* Sidebar Container */}
            <div 
                className={clsx(
                    "fixed inset-y-0 left-0 z-30 w-72 transform bg-[#1a1c1e] text-white transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 flex flex-col border-r border-white/5",
                    open ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Logo Section */}
                <div className="flex flex-col items-center justify-center h-32 px-4 border-b border-white/5 bg-[#1a1c1e]">
                    <div className="flex items-center gap-3">
                    <img src={hukumLogo} alt="Hukum" className="h-16 w-16 mx-auto mb-4 object-contain drop-shadow-lg" />
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold tracking-wider text-white">SIAGA</span>
                            <span className="text-sm tracking-[0.2em] text-zinc-400">PTPN</span>
                        </div>
                    </div>
                </div>

                {/* Navigation Content */}
                <div className="flex-1 overflow-y-auto py-6">
                    <nav className="space-y-1">
                        {mainNavigation.map(renderNavItem)}

                        <div className="mt-8 mb-2 px-4">
                            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                                Master Data
                            </h3>
                        </div>
                        {masterDataNavigation
                            .filter(item => !item.roles || (user && item.roles.includes(user.role)))
                            .map(renderNavItem)
                        }
                    </nav>
                </div>

                {/* Bottom Section */}
                <div className="p-4 border-t border-white/5 space-y-1 bg-[#1a1c1e]">
                    <button
                        onClick={() => logout && logout()}
                        className="w-full group flex items-center px-4 py-3 text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition-colors rounded-md"
                    >
                        <LogOut className="mr-3 h-5 w-5 text-zinc-500 group-hover:text-zinc-300" />
                        Log Out
                    </button>
                    <Link
                        to="/help"
                        className="group flex items-center px-4 py-3 text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-white transition-colors rounded-md"
                    >
                        <HelpCircle className="mr-3 h-5 w-5 text-zinc-500 group-hover:text-zinc-300" />
                        Help
                    </Link>
                </div>
            </div>
        </>
    );
}
