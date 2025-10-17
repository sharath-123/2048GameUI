import React from 'react';


export default function Controls({ size, setSize, onRestart }) {
    return (
        <div className="controls">
            <label>Board size:&nbsp;
                <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
                    {[3, 4, 5, 6].map(s => <option key={s} value={s}>{s}×{s}</option>)}
                </select>
            </label>
            <button className="restart" onClick={onRestart}>New Game</button>
        </div>
    );
}