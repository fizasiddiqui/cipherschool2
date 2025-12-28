const express = require('express');
const router = express.Router();
const { executeQuery } = require('../services/queryExecutor');
const { getHint } = require('../services/llmService');
const Assignment = require('../models/Assignment');

// POST /api/run
// Body: { query: string }
router.post('/run', async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: 'Query is required' });

    try {
        const results = await executeQuery(query);
        res.json({ results });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// POST /api/hint
// Body: { assignmentId: string, query: string }
router.post('/hint', async (req, res) => {
    const { assignmentId, query } = req.body;
    if (!assignmentId) return res.status(400).json({ error: 'Assignment ID required' });

    try {
        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) return res.status(404).json({ error: 'Assignment not found' });

        const hint = await getHint(assignment, query);
        res.json({ hint });
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
