import React from "react";

export default function Item({ text, onDelete, onCheck }) {
    return (
        <div style={{ backgroundColor: "beige" }}>
            <input
                type="checkbox"
                onChange={(e) => onCheck(e.target.checked)}
            />
            <label>{text}</label>
            <button onClick={onDelete}>x</button>
        </div>
    );
}
