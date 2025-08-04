import { useState } from "react";
import "./App.css";
import Item from "./components/Item";

function App() {
    const [text, setText] = useState("");
    const [todo, setTodo] = useState(["공부하기", "밥먹기"]);
    const [checked, setChecked] = useState([]);
    const [filter, setFilter] = useState("All");

    const handleDelete = (index) => {
        setTodo((prev) => prev.filter((item, i) => i !== index));
    };

    const handleCheck = (index, isChecked) => {
        if (isChecked) {
            setChecked((prev) => [...prev, index]);
        } else {
            setChecked((prev) => prev.filter((i) => i !== index));
        }
    };

    const handleFilter = () => {
        if (filter === "All") return todo;
        else if (filter === "Active")
            return todo.filter((_, i) => !checked.includes(i));
        else if (filter === "Complecated")
            return todo.filter((_, i) => checked.includes(i));
    };

    return (
        <>
            <div>
                <button onClick={() => setFilter("All")}>All</button>
                <button onClick={() => setFilter("Active")}>Active</button>
                <button onClick={() => setFilter("Complecated")}>
                    Complecated
                </button>
            </div>
            <div className="item-box">
                {handleFilter().map((text, i) => (
                    <Item
                        key={i}
                        text={text}
                        onDelete={() => handleDelete(i)}
                        onCheck={(isChecked) => handleCheck(i, isChecked)}
                    />
                ))}
            </div>
            <div>
                <input
                    type="text"
                    placeholder="Add Todo"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button
                    type="button"
                    onClick={() => setTodo((prev) => [...prev, text])}
                >
                    Add
                </button>
            </div>
        </>
    );
}

export default App;
