const express = require('express');
const router = express.Router();
const zohoService = require('../services/zoho.service');
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
const DEMO_USER_ID = '00000000-0000-0000-0000-000000000000';

const getAccessToken = async (res) => {
    const { data: account, error } = await supabase
        .from('connected_accounts')
        .select('access_token')
        .eq('user_id', DEMO_USER_ID)
        .eq('provider', 'zoho')
        .single();

    if (error || !account) {
        res.status(401).json({ error: 'Not connected to Zoho' });
        return null;
    }
    return account.access_token;
};

// GET Personal Tasks
router.get('/zoho/personal', async (req, res) => {
    try {
        const token = await getAccessToken(res);
        if (!token) return;

        const tasks = await zohoService.getPersonalTasks(token);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch personal tasks' });
    }
});

// GET All Groups
router.get('/zoho/groups', async (req, res) => {
    try {
        const token = await getAccessToken(res);
        if (!token) return;

        const groups = await zohoService.getGroups(token);
        res.json(groups);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch groups' });
    }
});

// GET Tasks in a specific Group
router.get('/zoho/groups/:groupId', async (req, res) => {
    try {
        const token = await getAccessToken(res);
        if (!token) return;

        const { groupId } = req.params;
        const tasks = await zohoService.getGroupTasks(token, groupId);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: `Failed to fetch tasks for group` });
    }
});

module.exports = router;
