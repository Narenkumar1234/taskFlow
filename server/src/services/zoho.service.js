const axios = require('axios');

const ZOHO_AUTH_URL = 'https://accounts.zoho.in/oauth/v2/auth';
const ZOHO_TOKEN_URL = 'https://accounts.zoho.in/oauth/v2/token';

// Scopes for Zoho Mail Tasks (Personal)
const SCOPES = 'ZohoMail.tasks.ALL';

exports.getAuthUrl = () => {
    const { ZOHO_CLIENT_ID, ZOHO_REDIRECT_URI } = process.env;
    if (!ZOHO_CLIENT_ID || !ZOHO_REDIRECT_URI) throw new Error('Zoho Config Missing');

    const params = new URLSearchParams({
        scope: SCOPES,
        client_id: ZOHO_CLIENT_ID,
        response_type: 'code',
        access_type: 'offline', // For refresh token
        redirect_uri: ZOHO_REDIRECT_URI,
        prompt: 'consent'
    });

    return `${ZOHO_AUTH_URL}?${params.toString()}`;
};

exports.exchangeCodeForToken = async (code) => {
    const { ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REDIRECT_URI } = process.env;

    const params = new URLSearchParams({
        code,
        client_id: ZOHO_CLIENT_ID,
        client_secret: ZOHO_CLIENT_SECRET,
        redirect_uri: ZOHO_REDIRECT_URI,
        grant_type: 'authorization_code'
    });

    const response = await axios.post(ZOHO_TOKEN_URL, params);
    return response.data;
};

const parseTask = (t, providerType) => ({
    id: t.taskId || t.id,
    title: t.subject || t.title,
    status: t.status,
    description: t.description,
    dueDate: t.dueDate,
    priority: t.priority,
    provider: 'zoho',
    type: providerType // 'personal' or 'group'
});

exports.getPersonalTasks = async (accessToken) => {
    try {
        const response = await axios.get('https://mail.zoho.in/api/tasks/me', {
            headers: { Authorization: `Bearer ${accessToken}` }
        });
        const tasks = response.data.data?.tasks || [];
        return tasks.map(t => parseTask(t, 'personal'));
    } catch (error) {
        console.error("Error fetching personal tasks:", error.response?.data || error.message);
        throw error;
    }
};

exports.getGroups = async (accessToken) => {
    try {
        const response = await axios.get('https://mail.zoho.in/api/tasks/groups', {
            headers: { Authorization: `Bearer ${accessToken}` }
        });
        // Response: { data: { groups: [...] } }
        return response.data.data?.groups || [];
    } catch (error) {
        console.error("Error fetching groups:", error.response?.data || error.message);
        throw error;
    }
};

exports.getGroupTasks = async (accessToken, groupId) => {
    try {
        const response = await axios.get(`https://mail.zoho.in/api/tasks/groups/${groupId}`, {
            headers: { Authorization: `Bearer ${accessToken}` }
        });
        const tasks = response.data.data?.tasks || [];
        return tasks.map(t => parseTask(t, 'group'));
    } catch (error) {
        console.error(`Error fetching tasks for group ${groupId}:`, error.response?.data || error.message);
        throw error;
    }
};
