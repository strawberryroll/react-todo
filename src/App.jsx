import { useState } from "react";
import "./App.css";
import Item from "./components/Item";

function App() {
    const [text, setText] = useState("");
    const [todo, setTodo] = useState(["공부하기", "밥먹기"]);
    const [active, setActive] = useState([]);
    const [complecated, setComplecated] = useState([]);

    const handleDelete = (index) => {
        setTodo((prev) => prev.filter((item, i) => i !== index));
    };

    return (
        <>
            <div>
                <button>All</button>
                <button>Active</button>
                <button>Complecated</button>
            </div>
            <div className="item-box">
                {todo.map((text, i) => (
                    <Item
                        key={i}
                        text={text}
                        onDelete={() => handleDelete(i)}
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
