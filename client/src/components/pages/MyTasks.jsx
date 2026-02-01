import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Loader2, Box, Users, User, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';

// Sub-components could be moved to separate files later
const ZohoTasksView = () => {
    const [tasks, setTasks] = useState([]);
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeSection, setActiveSection] = useState('personal'); // 'personal' | 'group-{id}'
    const [sidebarOpen, setSidebarOpen] = useState(true);

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const [personalRes, groupsRes] = await Promise.all([
                axios.get('http://localhost:3000/api/tasks/zoho/personal'),
                axios.get('http://localhost:3000/api/tasks/zoho/groups')
            ]);
            // Default to personal tasks
            setTasks(personalRes.data);
            setGroups(groupsRes.data);
        } catch (error) {
            console.error("Error fetching initial Zoho data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSectionChange = async (section) => {
        setActiveSection(section);
        setLoading(true);
        try {
            if (section === 'personal') {
                const res = await axios.get('http://localhost:3000/api/tasks/zoho/personal');
                setTasks(res.data);
            } else if (section.startsWith('group-')) {
                const groupId = section.replace('group-', '');
                const res = await axios.get(`http://localhost:3000/api/tasks/zoho/groups/${groupId}`);
                setTasks(res.data);
            }
        } catch (error) {
            console.error("Error changing section", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-[600px] gap-6">
            {/* Left Sidebar */}
            <div className="w-64 flex-shrink-0 space-y-4 border-r border-slate-800 pr-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Lists</div>

                <button
                    onClick={() => handleSectionChange('personal')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${activeSection === 'personal' ? 'bg-yellow-500 text-black font-medium' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                    <User size={16} /> Personal Tasks
                </button>

                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-6 mb-2">Groups</div>
                <div className="space-y-1">
                    {groups.map(group => (
                        <button
                            key={group.id}
                            onClick={() => handleSectionChange(`group-${group.id}`)}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${activeSection === `group-${group.id}` ? 'bg-yellow-500 text-black font-medium' : 'text-slate-300 hover:bg-slate-800'}`}
                        >
                            <Users size={16} />
                            <span className="truncate">{group.name}</span>
                        </button>
                    ))}
                    {groups.length === 0 && <div className="text-slate-600 text-xs px-3">No groups found</div>}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto pr-2">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        {activeSection === 'personal' ? 'Personal Tasks' : groups.find(g => `group-${g.id}` === activeSection)?.name || 'Group Tasks'}
                        <span className="text-sm font-normal text-slate-500">({tasks.length})</span>
                    </h3>
                    <button onClick={() => handleSectionChange(activeSection)} className="p-2 hover:bg-slate-800 rounded-full text-slate-400">
                        <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>

                <div className="space-y-3">
                    {tasks.map(task => (
                        <Card key={task.id} className="p-4 flex items-start gap-4 hover:border-slate-600 transition-colors group">
                            <div className={`mt-1 w-4 h-4 rounded-full border-2 flex-shrink-0 ${task.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-slate-500 group-hover:border-yellow-500'}`} />
                            <div className="flex-1 min-w-0">
                                <h4 className={`text-sm font-medium ${task.status === 'completed' ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                                    {task.title}
                                </h4>
                                <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                                    {task.dueDate && <span>Due: {task.dueDate}</span>}
                                    {task.priority && <span className={`px-1.5 py-0.5 rounded ${task.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-slate-800'}`}>{task.priority}</span>}
                                </div>
                            </div>
                        </Card>
                    ))}
                    {tasks.length === 0 && !loading && (
                        <div className="text-center py-12 border border-dashed border-slate-800 rounded-lg text-slate-500">
                            No tasks found in this list.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default function MyTasks() {
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState('taskflow'); // 'taskflow' | 'zoho' | 'google'

    useEffect(() => {
        // Auto-switch to Zoho tab if redirected from Zoho auth
        if (searchParams.get('provider') === 'zoho') {
            setActiveTab('zoho');
        }
    }, [searchParams]);

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <header>
                <h2 className="text-3xl font-bold text-slate-100">My Tasks</h2>
            </header>

            {/* Tab Navigation */}
            <div className="flex items-center gap-1 bg-secondary/30 p-1 rounded-xl w-fit">
                <button
                    onClick={() => setActiveTab('taskflow')}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'taskflow' ? 'bg-primary text-black shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
                >
                    Taskflow
                </button>
                <button
                    onClick={() => setActiveTab('zoho')}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'zoho' ? 'bg-[#FFEB3B] text-black shadow-lg shadow-[#FFEB3B]/20' : 'text-slate-400 hover:text-white'}`}
                >
                    Zoho Tasks
                </button>
                <button
                    onClick={() => setActiveTab('google')}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'google' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:text-white'}`}
                >
                    Google Tasks
                </button>
            </div>

            {/* Tab Content */}
            <div className="min-h-[500px]">
                {activeTab === 'taskflow' && (
                    <div className="text-center py-20 text-slate-500">
                        <Box size={48} className="mx-auto mb-4 opacity-20" />
                        <p>Local Taskflow module coming soon...</p>
                    </div>
                )}

                {activeTab === 'zoho' && (
                    <ZohoTasksView />
                )}

                {activeTab === 'google' && (
                    <div className="text-center py-20 text-slate-500">
                        <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                            <Loader2 size={32} />
                        </div>
                        <p>Google Integration not yet connected.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
