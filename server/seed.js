require('dotenv').config();
const mongoose = require('mongoose');
const Assignment = require('./models/Assignment');
const { connectMongoDB } = require('./config/db');

const seedData = [
    {
        title: 'Basic SELECT',
        description: 'Learn how to retrieve data from a table.',
        difficulty: 'Easy',
        question: 'Select all columns from the `students` table.',
        sampleQuery: 'SELECT * FROM students;',
        tableSchemas: [
            {
                tableName: 'students',
                columns: ['id', 'name', 'age', 'major']
            }
        ]
    },
    {
        title: 'Filtering Data',
        description: 'Use WHERE clause to filter results.',
        difficulty: 'Easy',
        question: 'Find all students who are majoring in "Computer Science".',
        sampleQuery: "SELECT * FROM students WHERE major = 'Computer Science';",
        tableSchemas: [
            {
                tableName: 'students',
                columns: ['id', 'name', 'age', 'major']
            }
        ]
    },
    {
        title: 'Counting Rows',
        description: 'Use aggregate functions like COUNT.',
        difficulty: 'Medium',
        question: 'Count how many students are enrolled.',
        sampleQuery: 'SELECT COUNT(*) FROM students;',
        tableSchemas: [
            {
                tableName: 'students',
                columns: ['id', 'name', 'age', 'major']
            }
        ]
    }
];

const seedDB = async () => {
    try {
        await connectMongoDB();
        await Assignment.deleteMany({});
        await Assignment.insertMany(seedData);
        console.log('Database seeded successfully');
        process.exit();
    } catch (error) {
        console.error('Seed error:', error);
        process.exit(1);
    }
};

seedDB();
