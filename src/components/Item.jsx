import React from "react";

export default function Item({ text, onDelete, onCheck, checked }) {
    return (
        <div style={{ backgroundColor: "beige" }}>
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onCheck(e.target.checked)}
            />
            <label>{text}</label>
            <button onClick={onDelete}>x</button>
        </div>
    );
}
