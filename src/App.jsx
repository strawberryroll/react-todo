import { useEffect, useState } from "react";
import styles from "./App.module.css";
import Item from "./components/Item";
import Header from "./components/Header/Header";
import Main from "./components/Main";
import Bottom from "./components/Bottom";
import LightModeProvider from "./context/LightModeProvider";
import TodoList from "./components/TodoList/TodoList";

const filters = ["all", "active", "completed"];
function App() {
    // const [text, setText] = useState("");
    // const [todo, setTodo] = useState([]);
    // const [checked, setChecked] = useState([]);
    // const [filter, setFilter] = useState("All");
    // const [isInitial, setIsInitial] = useState(false);

    // const handleDelete = (id) => {
    //     setTodo((prev) => prev.filter((obj) => id !== obj.id));
    // };

    // const handleCheck = (id, isChecked) => {
    //     if (isChecked) {
    //         setChecked((prev) => [...prev, id]);
    //     } else {
    //         setChecked((prev) => prev.filter((n) => n !== id));
    //     }
    // };

    // const handleFilter = () => {
    //     if (filter === "All") return todo;
    //     else if (filter === "Active")
    //         return todo.filter((obj) => !checked.includes(obj.id));
    //     else if (filter === "Completed")
    //         return todo.filter((obj) => checked.includes(obj.id));
    // };

    // useEffect(() => {
    //     const todoSaved = localStorage.getItem("todo");
    //     const checkSaved = localStorage.getItem("checked");

    //     if (todoSaved) {
    //         setTodo(JSON.parse(todoSaved));
    //     } else {
    //         const initialTodo = [
    //             { text: "짜장면 먹기", id: 0 },
    //             { text: "떡볶이 먹기", id: 1 },
    //         ];
    //         localStorage.setItem("todo", JSON.stringify(initialTodo));
    //         setTodo(initialTodo);
    //     }

    //     if (checkSaved) {
    //         setChecked(JSON.parse(checkSaved));
    //     }

    //     setIsInitial(true);
    // }, []);

    // useEffect(() => {
    //     if (isInitial) {
    //         localStorage.setItem("todo", JSON.stringify(todo));
    //     }
    // }, [todo, isInitial]);

    // useEffect(() => {
    //     if (isInitial) {
    //         localStorage.setItem("checked", JSON.stringify(checked));
    //     }
    // }, [checked, isInitial]);

    const [filter, setFilter] = useState(filters[0]);

    return (
        // <LightModeProvider>
        //     <div className={styles.ground}>
        //         <div className={styles.container}>
        //             <Header filter={filter} setFilter={setFilter} />

        //             <Main
        //                 handleFilter={handleFilter}
        //                 handleCheck={handleCheck}
        //                 handleDelete={handleDelete}
        //                 checked={checked}
        //             />

        //             <Bottom text={text} setText={setText} setTodo={setTodo} />
        //         </div>
        //     </div>
        // </LightModeProvider>
        <>
            <Header
                filters={filters}
                filter={filter}
                onFilterChange={setFilter}
            />
            <TodoList filter={filter} />
        </>
    );
}

export default App;
