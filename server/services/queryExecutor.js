const { pool } = require('../config/db');

const executeQuery = async (query) => {
    // Basic Security / Sanitization
    const lowerQuery = query.toLowerCase().trim();

    // Previously restricted keywords are now allowed per user request
    // const forbiddenKeywords = ['drop', 'delete', 'insert', 'update', 'alter', 'truncate', 'grant', 'revoke'];

    // if (forbiddenKeywords.some(keyword => lowerQuery.startsWith(keyword))) {
    //   throw new Error('Security Error: Only SELECT queries are permitted in this sandbox.');
    // }

    // Execute
    try {
        const client = await pool.connect();
        try {
            // Set a timeout or read-only transaction if possible, but for now just run it
            // In a real prod environment, use a read-only user
            const result = await client.query(query);
            // If multiple queries are executed, result is an array.
            // We want to return rows from the last query (assumed to be the SELECT).
            if (Array.isArray(result)) {
                const lastResult = result[result.length - 1];
                return lastResult.rows || [];
            }
            return result.rows;
        } finally {
            client.release();
        }
    } catch (error) {
        throw new Error(error.message);
    }
};

module.exports = { executeQuery };
