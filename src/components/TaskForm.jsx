import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/taskSlice";

function TaskForm() {
    const dispatch = useDispatch();

    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("Medium");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        const newTask = {
            id: crypto.randomUUID(),
            title: title.trim(),
            priority,
            completed: false,
            createdAt: new Date().toISOString(),
        };

        dispatch(addTask(newTask));

        setTitle("");
        setPriority("Medium");
    };

    return (
        <section>
            <span className="eyebrow">CREATE TASK</span>

            <form className="task-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    aria-label="Task title"
                />

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    aria-label="Task priority"
                >
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                </select>

                <button type="submit">+ Add Task</button>
            </form>
        </section>
    );
}

export default TaskForm;