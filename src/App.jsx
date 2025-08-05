import { useState } from "react";
import styles from "./App.module.css";
import Item from "./components/Item";
import Header from "./components/Header";
import Main from "./components/Main";
import Bottom from "./components/Bottom";
import LightModeProvider from "./context/LightModeProvider";

function App() {
    const [text, setText] = useState("");
    const [todo, setTodo] = useState([
        { text: "짜장면 먹기", id: 0 },
        { text: "떡볶이 먹기", id: 1 },
    ]);
    const [checked, setChecked] = useState([]);
    const [filter, setFilter] = useState("All");

    const handleDelete = (id) => {
        setTodo((prev) => prev.filter((obj) => id !== obj.id));
    };

    const handleCheck = (id, isChecked) => {
        if (isChecked) {
            setChecked((prev) => [...prev, id]);
        } else {
            setChecked((prev) => prev.filter((n) => n !== id));
        }
    };

    const handleFilter = () => {
        if (filter === "All") return todo;
        else if (filter === "Active")
            return todo.filter((obj) => !checked.includes(obj.id));
        else if (filter === "Completed")
            return todo.filter((obj) => checked.includes(obj.id));
    };

    return (
        <LightModeProvider>
            <div className={styles.ground}>
                <div className={styles.container}>
                    <Header filter={filter} setFilter={setFilter} />

                    <Main
                        handleFilter={handleFilter}
                        handleCheck={handleCheck}
                        handleDelete={handleDelete}
                        checked={checked}
                    />

                    <Bottom text={text} setText={setText} setTodo={setTodo} />
                </div>
            </div>
        </LightModeProvider>
    );
}

export default App;
