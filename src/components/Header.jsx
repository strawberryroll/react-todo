import React, { useContext } from "react";
import styles from "./Header.module.css";
import { IoMdSunny } from "react-icons/io";
import { LightModeContext } from "../context/LightModeContext";

export default function Header({ setFilter }) {
    const { lightMode, toggleLightMode } = useContext(LightModeContext);

    return (
        <div
            className={`${styles.container} ${
                lightMode ? styles.lightColor : ""
            } `}
        >
            <IoMdSunny
                className={styles.sunny}
                color={lightMode ? `#000` : `#fff`}
                size="20"
                onClick={() => toggleLightMode()}
            />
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
