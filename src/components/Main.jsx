import React from "react";
import Item from "./Item";
import styles from "./Main.module.css";

export default function Main({
    handleFilter,
    handleCheck,
    handleDelete,
    checked,
}) {
    return (
        <div className={styles.container}>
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
