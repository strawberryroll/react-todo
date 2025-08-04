import React from "react";

export default function Item({ text, onDelete }) {
    return (
        <div style={{ backgroundColor: "beige" }}>
            <input type="checkbox" />
            <label>{text}</label>
            <button onClick={onDelete}>x</button>
        </div>
    );
}
