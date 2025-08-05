import React from "react";
import styles from "./Bottom.module.css";

export default function Bottom({ text, setText, setTodo }) {
    return (
        <div className={styles.container}>
            <input
                className={styles.input}
                type="text"
                placeholder="Add Todo"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                className={styles.button}
                type="button"
                onClick={() => {
                    setTodo((prev) => [
                        ...prev,
                        { text: text, id: Date.now() },
                    ]);
                    setText("");
                }}
            >
                Add
            </button>
        </div>
    );
}
