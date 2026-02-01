import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Settings, Plug } from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary/20 text-primary' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`
        }
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </NavLink>
);

export default function Layout() {
    return (
        <div className="flex h-screen overflow-hidden bg-background text-foreground">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 hidden md:flex flex-col p-4 bg-secondary/30">
                <div className="mb-8 px-4 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center font-bold text-white">
                        T
                    </div>
                    <h1 className="text-xl font-bold tracking-tight">TaskFlow</h1>
                </div>

                <nav className="flex-1 space-y-1">
                    <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
                    <SidebarItem to="/my-tasks" icon={CheckSquare} label="My Tasks" />
                    <SidebarItem to="/integrations" icon={Plug} label="Integrations" />
                    <SidebarItem to="/settings" icon={Settings} label="Settings" />
                </nav>

                <div className="mt-auto px-4 py-4 text-xs text-slate-500">
                    v0.1.0 Beta
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <Outlet />
            </main>
        </div>
    );
}
