require('dotenv').config();
const { pool } = require('./config/db');

const seedPostgres = async () => {
    const createTableQuery = `
    CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100),
      age INTEGER,
      major VARCHAR(100)
    );
  `;

    const insertDataQuery = `
    INSERT INTO students (name, age, major) VALUES
    ('Alice Johnson', 20, 'Computer Science'),
    ('Bob Smith', 22, 'Mathematics'),
    ('Charlie Brown', 21, 'Computer Science'),
    ('Diana Ross', 19, 'Physics'),
    ('Ethan Hunt', 23, 'Engineering');
  `;

    try {
        const client = await pool.connect();
        console.log('Connected to PostgreSQL');

        await client.query('DROP TABLE IF EXISTS students'); // Reset table
        await client.query(createTableQuery);
        console.log('Created "students" table');

        await client.query(insertDataQuery);
        console.log('Inserted mock data into "students"');

        client.release();
        process.exit();
    } catch (err) {
        console.error('Error seeding PostgreSQL:', err);
        process.exit(1);
    }
};

seedPostgres();
