import React, { useState } from "react";
import AddTodo from "../AddTodo";
import Todo from "../Todo/Todo";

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

    const handleUpdate = (updated) => {
        console.log(updated);

        setTodos(
            todos.map((todo) => (todo.id === updated.id ? updated : todo))
        );
    };

    const handleDelete = (deleted) => {
        setTodos(todos.filter((todo) => deleted.id !== todo.id));
    };

    return (
        <section>
            <ul>
                {todos.map((item) => (
                    <Todo
                        key={item.id}
                        todo={item}
                        onUpdate={handleUpdate}
                        onDelete={handleDelete}
                    />
                ))}
            </ul>
            <AddTodo onAdd={handleAdd} />
        </section>
    );
}
