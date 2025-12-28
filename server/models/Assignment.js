const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Easy',
    },
    question: {
        type: String, // The actual problem statement
        required: true,
    },
    sampleQuery: {
        type: String,
        default: 'SELECT * FROM students;',
    },
    expectedResult: {
        type: Object, // Can be refined, used for validation if needed
    },
    tableSchemas: [
        {
            tableName: String,
            columns: [String], // e.g. ["id", "name", "age"]
            // data: [] // Could include sample data snippet here for UI
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);
