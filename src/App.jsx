/*
App.jsx - Name Display (React)

Paste this file into `src/App.jsx` in a Vite or Create React App project.
This is a single-file React component that shows the typed name live.
*/

import React, { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f7f7f7',
    padding: '24px',
  };

  const cardStyle = {
    maxWidth: 540,
    width: '100%',
    background: '#fff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    boxSizing: 'border-box',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Name Display</h1>
        <p style={{ marginTop: 8, color: '#555' }}>
          Type your name and it will appear below in real time.
        </p>

        <div style={{ marginTop: 12 }}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            style={inputStyle}
            aria-label="Name input"
          />
        </div>

        <div style={{ marginTop: 16, fontSize: 18 }}>
          <strong>Hello{ name ? `, ${name}` : '' }</strong>
        </div>
      </div>
    </div>
  );
}
