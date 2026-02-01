import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function Connections() {
    const [loading, setLoading] = useState(false);
    // In a real app, check active connections via API
    const [zohoConnected, setZohoConnected] = useState(false);

    const handleConnectZoho = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:3000/api/auth/zoho/connect');
            window.location.href = response.data.url;
        } catch (error) {
            console.error("Failed to start auth", error);
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <header>
                <h2 className="text-3xl font-bold text-yellow-500">Integrations</h2>
                <p className="text-slate-400 mt-2">Manage your connections to external services.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Zoho Card */}
                <Card className="p-6 border border-slate-700 bg-secondary/30 flex flex-col justify-between h-48">
                    <div>
                        <div className="flex justify-between items-start">
                            <h3 className="text-xl font-bold text-slate-200">Zoho Tasks</h3>
                            {zohoConnected ? (
                                <span className="flex items-center gap-1 text-green-500 text-xs bg-green-500/10 px-2 py-1 rounded-full">
                                    <CheckCircle2 size={12} /> Connected
                                </span>
                            ) : (
                                <span className="text-slate-500 text-xs bg-slate-800 px-2 py-1 rounded-full">Disconnected</span>
                            )}
                        </div>
                        <p className="text-slate-400 text-sm mt-2">
                            Sync your personal and group tasks from Zoho Projects/Mail.
                        </p>
                    </div>

                    <button
                        onClick={handleConnectZoho}
                        disabled={loading || zohoConnected}
                        className={`w-full py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${zohoConnected
                                ? 'bg-green-600/20 text-green-500 cursor-default'
                                : 'bg-yellow-500 hover:bg-yellow-400 text-black'
                            }`}
                    >
                        {loading ? <Loader2 className="animate-spin" size={18} /> : (zohoConnected ? 'Connected' : 'Connect Zoho')}
                    </button>
                </Card>

                {/* Google Card */}
                <Card className="p-6 border border-slate-700 bg-secondary/30 flex flex-col justify-between h-48 opacity-75">
                    <div>
                        <div className="flex justify-between items-start">
                            <h3 className="text-xl font-bold text-slate-200">Google Tasks</h3>
                            <span className="text-slate-500 text-xs bg-slate-800 px-2 py-1 rounded-full">Coming Soon</span>
                        </div>
                        <p className="text-slate-400 text-sm mt-2">
                            Sync tasks from your Google account.
                        </p>
                    </div>

                    <button disabled className="w-full py-2 bg-slate-700 text-slate-400 rounded-lg cursor-not-allowed">
                        Connect Google
                    </button>
                </Card>
            </div>
        </div>
    );
}
