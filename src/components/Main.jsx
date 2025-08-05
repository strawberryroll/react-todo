import React, { useContext } from "react";
import Item from "./Item";
import styles from "./Main.module.css";
import { LightModeContext } from "../context/LightModeContext";

export default function Main({
    handleFilter,
    handleCheck,
    handleDelete,
    checked,
}) {
    const { lightMode } = useContext(LightModeContext);

    return (
        <div
            className={`${styles.container} ${
                lightMode ? styles.lightColor : ""
            }`}
        >
            {handleFilter().map((obj) => (
                <Item
                    key={obj.id}
                    text={obj.text}
                    onDelete={() => handleDelete(obj.id)}
                    onCheck={(isChecked) => handleCheck(obj.id, isChecked)}
                    checked={checked.includes(obj.id)}
                />
            ))}
        </div>
    );
}
