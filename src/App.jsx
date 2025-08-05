import { useState } from "react";
import "./App.css";
import Item from "./components/Item";

function App() {
    const [text, setText] = useState("");
    const [todo, setTodo] = useState([
        { text: "공부하기", id: 0 },
        { text: "밥먹기", id: 1 },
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

    console.log(checked);

    return (
        <>
            <div>
                <button onClick={() => setFilter("All")}>All</button>
                <button onClick={() => setFilter("Active")}>Active</button>
                <button onClick={() => setFilter("Completed")}>
                    Completed
                </button>
            </div>
            <div className="item-box">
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
            <div>
                <input
                    type="text"
                    placeholder="Add Todo"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button
                    type="button"
                    onClick={() =>
                        setTodo((prev) => [
                            ...prev,
                            { text: text, id: Date.now() },
                        ])
                    }
                >
                    Add
                </button>
            </div>
        </>
    );
}

export default App;
