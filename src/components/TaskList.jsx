import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    deleteTask,
    toggleTask,
    updateTask,
    clearCompleted,
} from "../features/tasks/taskSlice";

function TaskList() {
    const tasks = useSelector((state) => state.tasks.tasks);
    const dispatch = useDispatch();

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editPriority, setEditPriority] = useState("Medium");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [sortBy, setSortBy] = useState("Newest");

    const [taskToDelete, setTaskToDelete] = useState(null);

    const completedCount = tasks.filter((task) => task.completed).length;

    const filtersActive =
        search.trim() !== "" ||
        statusFilter !== "All" ||
        priorityFilter !== "All" ||
        sortBy !== "Newest";

    const resetFilters = () => {
        setSearch("");
        setStatusFilter("All");
        setPriorityFilter("All");
        setSortBy("Newest");
    };

    const startEditing = (task) => {
        setEditingId(task.id);
        setEditTitle(task.title);
        setEditPriority(task.priority);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditTitle("");
        setEditPriority("Medium");
    };

    const saveTask = (task) => {
        if (!editTitle.trim()) return;

        dispatch(
            updateTask({
                ...task,
                title: editTitle.trim(),
                priority: editPriority,
            })
        );

        cancelEditing();
    };

    const confirmDelete = () => {
        if (!taskToDelete) return;

        dispatch(deleteTask(taskToDelete.id));
        setTaskToDelete(null);
    };

    const cancelDelete = () => {
        setTaskToDelete(null);
    };

    const handleEditKeyDown = (event, task) => {
        if (event.key === "Enter") {
            saveTask(task);
        }

        if (event.key === "Escape") {
            cancelEditing();
        }
    };

    useEffect(() => {
        if (!taskToDelete) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                cancelDelete();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [taskToDelete]);

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesStatus =
            statusFilter === "All" ||
            (statusFilter === "Pending" && !task.completed) ||
            (statusFilter === "Completed" && task.completed);

        const matchesPriority =
            priorityFilter === "All" ||
            task.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    const sortedTasks = [...filteredTasks].sort((a, b) => {
        const priorityOrder = {
            High: 3,
            Medium: 2,
            Low: 1,
        };

        if (sortBy === "Newest") {
            return (
                new Date(b.createdAt || 0).getTime() -
                new Date(a.createdAt || 0).getTime()
            );
        }

        if (sortBy === "Oldest") {
            return (
                new Date(a.createdAt || 0).getTime() -
                new Date(b.createdAt || 0).getTime()
            );
        }

        if (sortBy === "High Priority") {
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        }

        if (sortBy === "Low Priority") {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }

        return 0;
    });

    return (
        <section className="tasks-section">
            <div className="section-heading">
                <div>
                    <span className="eyebrow">MY WORKSPACE</span>
                    <h2>Your Tasks</h2>
                </div>

                <div className="section-actions">
                    <span className="task-count">
                        {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
                    </span>

                    {completedCount > 0 && (
                        <button
                            type="button"
                            className="clear-completed-btn"
                            onClick={() => dispatch(clearCompleted())}
                        >
                            Clear Completed
                        </button>
                    )}
                </div>
            </div>

            {tasks.length > 0 && (
                <>
                    <div className="task-toolbar">
                        <div className="search-box">
                            <span className="search-icon">⌕</span>

                            <input
                                type="text"
                                placeholder="Search your tasks..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                aria-label="Search tasks"
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            aria-label="Filter tasks by status"
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                        </select>

                        <select
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                            aria-label="Filter tasks by priority"
                        >
                            <option value="All">All Priority</option>
                            <option value="High">High Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="Low">Low Priority</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            aria-label="Sort tasks"
                        >
                            <option value="Newest">Newest First</option>
                            <option value="Oldest">Oldest First</option>
                            <option value="High Priority">High → Low</option>
                            <option value="Low Priority">Low → High</option>
                        </select>
                    </div>

                    {filtersActive && (
                        <div className="filter-actions">
                            <span>
                                Showing {sortedTasks.length} of {tasks.length} tasks
                            </span>

                            <button
                                type="button"
                                className="reset-filters-btn"
                                onClick={resetFilters}
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </>
            )}

            {tasks.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">✓</div>
                    <h3>You're all caught up</h3>
                    <p>Create your first task and start getting things done.</p>
                </div>
            ) : sortedTasks.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">⌕</div>
                    <h3>No matching tasks</h3>
                    <p>Try changing your search or reset the filters.</p>

                    <button
                        type="button"
                        className="reset-filters-btn"
                        onClick={resetFilters}
                    >
                        Reset Filters
                    </button>
                </div>
            ) : (
                <div className="task-list">
                    {sortedTasks.map((task) => (
                        <article
                            className={`task-card ${task.completed ? "task-completed" : ""
                                }`}
                            key={task.id}
                        >
                            {editingId === task.id ? (
                                <div className="edit-area">
                                    <input
                                        className="edit-input"
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                        onKeyDown={(e) => handleEditKeyDown(e, task)}
                                        aria-label="Edit task title"
                                        autoFocus
                                    />

                                    <select
                                        className="edit-select"
                                        value={editPriority}
                                        onChange={(e) => setEditPriority(e.target.value)}
                                        aria-label="Edit task priority"
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>

                                    <button
                                        type="button"
                                        className="save-btn"
                                        onClick={() => saveTask(task)}
                                    >
                                        Save
                                    </button>

                                    <button
                                        type="button"
                                        className="cancel-btn"
                                        onClick={cancelEditing}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="task-main">
                                        <button
                                            type="button"
                                            className={`check-btn ${task.completed ? "checked" : ""
                                                }`}
                                            onClick={() => dispatch(toggleTask(task.id))}
                                            aria-label={
                                                task.completed
                                                    ? `Mark ${task.title} incomplete`
                                                    : `Mark ${task.title} complete`
                                            }
                                        >
                                            {task.completed ? "✓" : ""}
                                        </button>

                                        <div className="task-info">
                                            <h3>{task.title}</h3>

                                            <div className="task-meta">
                                                <span
                                                    className={`priority priority-${task.priority.toLowerCase()}`}
                                                >
                                                    {task.priority}
                                                </span>

                                                <span>
                                                    {task.completed ? "Completed" : "In progress"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="task-actions">
                                        <button
                                            type="button"
                                            className="edit-btn"
                                            onClick={() => startEditing(task)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            className="delete-btn"
                                            onClick={() => setTaskToDelete(task)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </article>
                    ))}
                </div>
            )}

            {taskToDelete && (
                <div
                    className="modal-overlay"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) {
                            cancelDelete();
                        }
                    }}
                    role="presentation"
                >
                    <div
                        className="delete-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                    >
                        <div className="delete-modal-icon">!</div>

                        <span className="eyebrow">CONFIRM ACTION</span>

                        <h2 id="delete-modal-title">Delete this task?</h2>

                        <p className="delete-modal-text">
                            You're about to permanently delete
                            <strong> "{taskToDelete.title}"</strong>. This action cannot
                            be undone.
                        </p>

                        <div className="delete-modal-actions">
                            <button
                                type="button"
                                className="modal-cancel-btn"
                                onClick={cancelDelete}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                className="modal-delete-btn"
                                onClick={confirmDelete}
                                autoFocus
                            >
                                Delete Task
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default TaskList;