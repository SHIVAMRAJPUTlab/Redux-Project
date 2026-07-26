import { useSelector } from "react-redux";

function Dashboard() {
    const tasks = useSelector((state) => state.tasks.tasks);

    const total = tasks.length;

    const completed = tasks.filter(
        (task) => task.completed
    ).length;

    const pending = tasks.filter(
        (task) => !task.completed
    ).length;

    const highPriority = tasks.filter(
        (task) => task.priority === "High" && !task.completed
    ).length;

    const progress =
        total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <>
            <section className="dashboard">
                <div className="stat-card">
                    <span>Total Tasks</span>
                    <strong>{total}</strong>
                    <p>All tasks</p>
                </div>

                <div className="stat-card">
                    <span>Pending</span>
                    <strong>{pending}</strong>
                    <p>Still to complete</p>
                </div>

                <div className="stat-card">
                    <span>Completed</span>
                    <strong>{completed}</strong>
                    <p>Great progress</p>
                </div>

                <div className="stat-card">
                    <span>High Priority</span>
                    <strong>{highPriority}</strong>
                    <p>Needs attention</p>
                </div>
            </section>

            <section className="progress-card">
                <div className="progress-header">
                    <div>
                        <span className="eyebrow">YOUR PROGRESS</span>
                        <h3>Keep moving forward</h3>
                    </div>

                    <strong>{progress}%</strong>
                </div>

                <div className="progress-track">
                    <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                <p>
                    {completed} of {total} tasks completed
                </p>
            </section>
        </>
    );
}

export default Dashboard;