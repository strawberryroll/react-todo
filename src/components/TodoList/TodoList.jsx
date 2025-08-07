import React, { useState } from "react";
import AddTodo from "../AddTodo";

export default function TodoList() {
    const [todos, setTodos] = useState([
        { text: "장보기", id: "123", status: "active" },
        { text: "공부하기", id: "345", status: "active" },
    ]);

    const handleAdd = (todo) => {
        setTodos((prev) => [
            ...prev,
            { text: todo.text, id: todo.id, status: todo.status },
        ]);
    };

    return (
        <section>
            <ul>
                {todos.map((item) => (
                    <li key={item.id}>{item.text}</li>
                ))}
            </ul>
            <AddTodo onAdd={handleAdd} />
        </section>
    );
}
