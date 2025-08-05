import React, { useContext } from "react";
import styles from "./Item.module.css";
import { RiDeleteBin6Line } from "react-icons/ri";
import { LightModeContext } from "../context/LightModeContext";

export default function Item({ text, onDelete, onCheck, checked }) {
    const { lightMode } = useContext(LightModeContext);

    return (
        <div className={styles.item}>
            <div>
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onCheck(e.target.checked)}
                />
                <label
                    style={{
                        color: checked ? "gray" : lightMode ? "#000" : "",
                        textDecoration: checked ? "line-through" : "",
                    }}
                >
                    {text}
                </label>
            </div>
            <RiDeleteBin6Line
                onClick={onDelete}
                className={`${styles.bin} ${
                    lightMode ? styles.lightColor : ""
                }`}
            />
        </div>
    );
}
