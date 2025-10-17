import React from 'react';


function tileClass(val) {
    if (val === 0) return 'tile tile-empty';
    return `tile tile-${val}`;
}


export default function Tile({ value }) {
    return (
        <div className={tileClass(value)}>
            {value !== 0 ? <span className="tile-value">{value}</span> : null}
        </div>
    );
}