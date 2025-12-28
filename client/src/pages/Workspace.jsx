import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import CodeEditor from '../components/CodeEditor';
import ResultsTable from '../components/ResultsTable';
import './Workspace.scss';

const Workspace = () => {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [sqlCode, setSqlCode] = useState("-- Write your query here\nSELECT * FROM students;");
    const [results, setResults] = useState(null);
    const [error, setError] = useState(null);
    const [hint, setHint] = useState(null);
    const [loading, setLoading] = useState(false);
    const [executing, setExecuting] = useState(false);

    useEffect(() => {
        const fetchAssignment = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/assignments/${id}`);
                setAssignment(res.data);
                if (res.data.sampleQuery) setSqlCode(res.data.sampleQuery);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAssignment();
    }, [id]);

    const runQuery = async () => {
        setExecuting(true);
        setError(null);
        setResults(null);
        try {
            const res = await axios.post('http://localhost:5000/api/run', { query: sqlCode });
            setResults(res.data.results);
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setExecuting(false);
        }
    };

    const getHint = async () => {
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/hint', {
                assignmentId: id,
                query: sqlCode
            });
            setHint(res.data.hint);
        } catch (err) {
            alert("Failed to get hint");
        } finally {
            setLoading(false);
        }
    };

    if (!assignment) return <div>Loading Workspace...</div>;

    return (
        <div className="workspace">
            <div className="workspace__left">
                <div className="workspace__panel question-panel">
                    <div className="panel-header">
                        <h2>{assignment.title}</h2>
                        <span className={`badge ${assignment.difficulty.toLowerCase()}`}>{assignment.difficulty}</span>
                    </div>
                    <div className="panel-content">
                        <p className="question-text">{assignment.question}</p>
                        <div className="schema-viewer">
                            <h3>Expected Schema</h3>
                            {assignment.tableSchemas && assignment.tableSchemas.map((table, idx) => (
                                <div key={idx} className="table-schema">
                                    <strong>{table.tableName}</strong>: {table.columns.join(', ')}
                                </div>
                            ))}
                        </div>
                        {hint && (
                            <div className="hint-box">
                                <strong>AI Hint:</strong>
                                <p>{hint}</p>
                            </div>
                        )}
                    </div>
                    <div className="panel-actions">
                        <button className="btn-secondary" onClick={getHint} disabled={loading}>
                            {loading ? 'Thinking...' : 'Get Hint 💡'}
                        </button>
                    </div>
                </div>
            </div>

            <div className="workspace__right">
                <div className="workspace__editor">
                    <div className="toolbar">
                        <span>SQL Editor</span>
                        <button className="btn-primary" onClick={runQuery} disabled={executing}>
                            {executing ? 'Running...' : 'Execute Query ▶'}
                        </button>
                    </div>
                    <CodeEditor value={sqlCode} onChange={setSqlCode} theme="vs" />
                </div>
                <div className="workspace__results">
                    <ResultsTable results={results} error={error} />
                </div>
            </div>
        </div>
    );
};

export default Workspace;
