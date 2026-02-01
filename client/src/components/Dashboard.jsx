import React from 'react';
import { Card } from './ui/Card';
import { CheckCircle2, TrendingUp, Cloud } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    return (
        <div className="space-y-8">
            <header>
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400">
                    Welcome back, User
                </h2>
                <p className="text-slate-400 mt-2">Here's an overview of your tasks across platforms.</p>
            </header>

            {/* Top Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* My Tasks Card */}
                <Card className="border-l-4 border-l-blue-500">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                            <CheckCircle2 size={24} />
                        </div>
                        <span className="text-2xl font-bold">12</span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-200">My Tasks</h3>
                    <p className="text-sm text-slate-400">Local tasks pending</p>
                </Card>

                {/* Zoho Card */}
                <Link to="/integrations/zoho">
                    <Card className="border-l-4 border-l-yellow-500 cursor-pointer">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-400">
                                <TrendingUp size={24} />
                            </div>
                            <span className="text-xs font-mono bg-yellow-500/10 text-yellow-300 px-2 py-1 rounded">Connect</span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-200">Zoho Tasks</h3>
                        <p className="text-sm text-slate-400">Integration active</p>
                    </Card>
                </Link>

                {/* Google Card */}
                <Link to="/integrations/google">
                    <Card className="border-l-4 border-l-red-500 cursor-pointer">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-red-500/20 rounded-lg text-red-400">
                                <Cloud size={24} />
                            </div>
                            <span className="text-xs font-mono bg-red-500/10 text-red-300 px-2 py-1 rounded">Connect</span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-200">Google Tasks</h3>
                        <p className="text-sm text-slate-400">Sync disabled</p>
                    </Card>
                </Link>
            </div>

            {/* Recent Activity / Placeholder */}
            <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                <div className="p-8 rounded-xl border border-dashed border-slate-700 text-center text-slate-500">
                    No recent tasks synced. Connect an integration to get started.
                </div>
            </div>
        </div>
    );
}
