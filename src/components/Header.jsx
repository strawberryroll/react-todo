import React from "react";
import styles from "./Header.module.css";
import { IoMdSunny } from "react-icons/io";

export default function Header({ setFilter }) {
    return (
        <div className={styles.container}>
            <IoMdSunny className={styles.sunny} color="#fff" size="20" />
            <div>
                <button
                    className={styles.button}
                    onClick={() => setFilter("All")}
                >
                    All
                </button>
                <button
                    className={styles.button}
                    onClick={() => setFilter("Active")}
                >
                    Active
                </button>
                <button
                    className={styles.button}
                    onClick={() => setFilter("Completed")}
                >
                    Completed
                </button>
            </div>
        </div>
    );
}
