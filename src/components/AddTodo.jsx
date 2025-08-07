import React, { useState } from "react";

export default function AddTodo({ onAdd }) {
    const [text, setText] = useState("");

    const handleChange = (e) => setText(e.target.value);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim().length === 0) {
            setText("");
            return;
        }
        onAdd({ id: "6564", text: text.trim(), status: "active" });
        setText("");
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Add Todo"
                    value={text}
                    onChange={handleChange}
                />
                <button>Add</button>
            </form>
        </div>
    );
}
