import React from 'react';
import './ResultsTable.scss';

const ResultsTable = ({ results, error }) => {
    if (error) {
        return <div className="results-error">Error: {error}</div>;
    }

    if (!results || results.length === 0) {
        return <div className="results-empty">Run your query to see results here.</div>;
    }

    const columns = Object.keys(results[0]);

    return (
        <div className="results-table-container">
            <table className="results-table">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col}>{col}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {results.map((row, idx) => (
                        <tr key={idx}>
                            {columns.map((col) => (
                                <td key={col}>{row[col]}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ResultsTable;
