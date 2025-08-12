import React, { useEffect, useState } from "react";
import AddTodo from "../AddTodo/AddTodo";
import Todo from "../Todo/Todo";
import styles from "./TodoList.module.css";

export default function TodoList({ filter }) {
    const initialTodos = [
        { text: "장보기", id: "123", status: "active" },
        { text: "공부하기", id: "345", status: "active" },
    ];
    const [todos, setTodos] = useState(() => readTodosFromLocalStorage());

    const handleAdd = (todo) => {
        setTodos((prev) => [
            ...prev,
            { text: todo.text, id: todo.id, status: todo.status },
        ]);
    };

    const handleUpdate = (updated) => {
        setTodos(
            todos.map((todo) => (todo.id === updated.id ? updated : todo))
        );
    };

    const handleDelete = (deleted) => {
        setTodos(todos.filter((todo) => deleted.id !== todo.id));
    };

    useEffect(() => {
        if (localStorage.getItem("todos") === null) {
            setTodos(initialTodos);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const filtered = getFilteredItems(todos, filter);

    return (
        <section className={styles.container}>
            <ul className={styles.list}>
                {filtered.map((item) => (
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

function readTodosFromLocalStorage() {
    const todos = localStorage.getItem("todos");
    return todos ? JSON.parse(todos) : [];
}

function getFilteredItems(todos, filter) {
    if (filter === "all") {
        return todos;
    } else {
        return todos.filter((todo) => todo.status === filter);
    }
}
