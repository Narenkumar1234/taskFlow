import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card } from '../ui/Card';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function ZohoIntegration() {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState(searchParams.get('status'));
    const [loading, setLoading] = useState(false);
    const [tasks, setTasks] = useState([]);
    const [groups, setGroups] = useState([]);
    const [viewMode, setViewMode] = useState('personal'); // 'personal' | 'groups'
    const [selectedGroup, setSelectedGroup] = useState(null);

    // In a real app, we'd check if we are already connected via an API call
    const [isConnected, setIsConnected] = useState(status === 'success');

    useEffect(() => {
        if (isConnected) {
            if (viewMode === 'personal') {
                fetchPersonalTasks();
            } else if (viewMode === 'groups' && !selectedGroup) {
                fetchGroups();
            } else if (viewMode === 'groups' && selectedGroup) {
                fetchGroupTasks(selectedGroup.id);
            }
        }
    }, [isConnected, viewMode, selectedGroup]);

    const fetchPersonalTasks = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:3000/api/tasks/zoho/personal');
            setTasks(res.data);
        } catch (err) {
            console.error("Failed to fetch personal tasks", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchGroups = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:3000/api/tasks/zoho/groups');
            setGroups(res.data);
        } catch (err) {
            console.error("Failed to fetch groups", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchGroupTasks = async (groupId) => {
        try {
            setLoading(true);
            const res = await axios.get(`http://localhost:3000/api/tasks/zoho/groups/${groupId}`);
            setTasks(res.data);
        } catch (err) {
            console.error("Failed to fetch group tasks", err);
        } finally {
            setLoading(false);
        }
    };

    const handleConnect = async () => {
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
        <div className="max-w-4xl mx-auto space-y-8">
            <header className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-yellow-500">Zoho Tasks Integration</h2>
                    <p className="text-slate-400 mt-2">Connect your Zoho account to sync tasks seamlessly.</p>
                </div>
                {isConnected && (
                    <div className="flex gap-2">
                        <button
                            onClick={() => { setViewMode('personal'); setSelectedGroup(null); }}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${viewMode === 'personal' ? 'bg-yellow-500 text-black' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                        >
                            Personal
                        </button>
                        <button
                            onClick={() => { setViewMode('groups'); setSelectedGroup(null); }}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${viewMode === 'groups' ? 'bg-yellow-500 text-black' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                        >
                            Groups
                        </button>
                    </div>
                )}
            </header>

            {!isConnected ? (
                <Card className="border p-8 border-slate-700 bg-secondary/30">
                    <div className="flex flex-col items-center justify-center text-center space-y-6">
                        <div className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center text-yellow-500">
                            <AlertCircle size={40} />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-semibold">Not Connected</h3>
                            <p className="text-slate-400 max-w-sm">
                                Connect to import your existing tasks and manage them here.
                            </p>
                        </div>
                        <button
                            onClick={handleConnect}
                            disabled={loading}
                            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-lg transition-colors flex items-center gap-2"
                        >
                            {loading && <Loader2 className="animate-spin" size={20} />}
                            {loading ? 'Redirecting...' : 'Connect Zoho Account'}
                        </button>
                        {status === 'error' && (
                            <div className="p-3 bg-red-500/20 text-red-300 rounded-lg text-sm">
                                Something went wrong during connection. Please try again.
                            </div>
                        )}
                    </div>
                </Card>
            ) : (
                <div className="space-y-6">
                    {/* Breadcrumb for Groups */}
                    {viewMode === 'groups' && selectedGroup && (
                        <button
                            onClick={() => setSelectedGroup(null)}
                            className="flex items-center gap-2 text-slate-400 hover:text-white mb-4"
                        >
                            ← Back to Groups
                        </button>
                    )}

                    {/* Content Area */}
                    {viewMode === 'groups' && !selectedGroup ? (
                        // GROUPS LIST
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {groups.map(group => (
                                <Card
                                    key={group.id}
                                    onClick={() => setSelectedGroup(group)}
                                    className="p-6 cursor-pointer hover:border-yellow-500 transition-colors"
                                >
                                    <h4 className="text-lg font-bold text-slate-200">{group.name}</h4>
                                    <p className="text-sm text-slate-500 mt-1">{group.numberOfMembers} Members</p>
                                </Card>
                            ))}
                            {groups.length === 0 && !loading && (
                                <div className="col-span-2 text-center py-10 text-slate-500 border border-dashed border-slate-800 rounded-xl">
                                    No groups found.
                                </div>
                            )}
                        </div>
                    ) : (
                        // TASKS LIST (Personal OR Selected Group)
                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold flex items-center gap-2">
                                <CheckCircle2 className="text-green-500" size={20} />
                                {selectedGroup ? `${selectedGroup.name} Tasks` : 'Personal Tasks'} ({tasks.length})
                            </h3>

                            <div className="grid gap-3">
                                {tasks.map(task => (
                                    <Card key={task.id} className="flex justify-between items-center p-4 hover:border-yellow-500/50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-4 h-4 rounded-full border-2 ${task.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-slate-500'}`} />
                                            <div>
                                                <h4 className={task.status === 'completed' ? 'line-through text-slate-500' : 'text-slate-200'}>{task.title}</h4>
                                                <div className="flex gap-2 text-xs text-slate-500 mt-1">
                                                    {task.dueDate && <span>Due: {task.dueDate}</span>}
                                                    {task.priority && <span className="capitalize">Priority: {task.priority}</span>}
                                                </div>
                                            </div>
                                        </div>
                                        <span className="text-xs font-mono bg-yellow-500/10 text-yellow-300 px-2 py-1 rounded">Zoho</span>
                                    </Card>
                                ))}

                                {tasks.length === 0 && !loading && (
                                    <div className="text-center py-10 text-slate-500 border border-dashed border-slate-800 rounded-xl">
                                        No tasks found.
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {loading && (
                        <div className="flex justify-center p-8">
                            <Loader2 className="animate-spin text-yellow-500" size={32} />
                        </div>
                    )}
                </div>
            )}

            {/* Debug Info */}
            <div className="text-xs text-slate-600 font-mono p-4 border border-dashed border-slate-800 rounded">
                Debug Info: <br />
                Redirect URI expected: http://localhost:3000/api/auth/zoho/callback <br />
                View: {viewMode} {selectedGroup ? `> ${selectedGroup.name}` : ''}
            </div>
        </div>
    );
}
