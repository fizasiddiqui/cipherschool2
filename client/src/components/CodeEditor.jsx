import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ value, onChange, theme = 'vs-dark' }) => {
    return (
        <div style={{ height: '100%', width: '100%', borderRadius: '0.5rem', overflow: 'hidden' }}>
            <Editor
                height="100%"
                defaultLanguage="sql"
                theme={theme}
                value={value}
                onChange={onChange}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    scrollBeyondLastLine: false,
                    padding: { top: 10 },
                }}
            />
        </div>
    );
};

export default CodeEditor;
