import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Home.scss';

const Home = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/assignments');
                setAssignments(response.data);
            } catch (err) {
                console.error(err);
                setError('Failed to load assignments.');
            } finally {
                setLoading(false);
            }
        };

        fetchAssignments();
    }, []);

    if (loading) return <div className="home-loading">Loading assignments...</div>;
    if (error) return <div className="home-error">{error}</div>;

    return (
        <div className="home">
            <header className="home__header">
                <h1>SQL Assignments</h1>
                <p>Select a challenge to master your SQL skills.</p>
            </header>

            <div className="home__grid">
                {assignments.map((assignment) => (
                    <Link
                        to={`/assignment/${assignment._id}`}
                        key={assignment._id}
                        className="assignment-card"
                    >
                        <div className={`assignment-card__badge ${assignment.difficulty.toLowerCase()}`}>
                            {assignment.difficulty}
                        </div>
                        <h3 className="assignment-card__title">{assignment.title}</h3>
                        <p className="assignment-card__description">{assignment.description}</p>
                        <div className="assignment-card__footer">
                            Start Challenge &rarr;
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Home;
