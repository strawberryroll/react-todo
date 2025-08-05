import React, { useContext } from "react";
import styles from "./Bottom.module.css";
import { LightModeContext } from "../context/LightModeContext";

export default function Bottom({ text, setText, setTodo }) {
    const { lightMode } = useContext(LightModeContext);
    return (
        <div
            className={`${styles.container} ${
                lightMode ? styles.lightColor : ""
            }`}
        >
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
