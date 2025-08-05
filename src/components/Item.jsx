import React from "react";
import styles from "./Item.module.css";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function Item({ text, onDelete, onCheck, checked }) {
    return (
        <div className={styles.item}>
            <div>
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onCheck(e.target.checked)}
                />
                <label>{text}</label>
            </div>
            <RiDeleteBin6Line onClick={onDelete} className={styles.bin} />
        </div>
    );
}
