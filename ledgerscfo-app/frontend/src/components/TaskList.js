import React, { useEffect, useState } from "react";
import { getTasks, updateTask } from "../services/api";
import TaskForm from "./TaskForm";
import Filters from "./Filters";

function TaskList({ client }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchTasks = () => {
    getTasks(client._id).then(res => setTasks(res.data));
  };

  useEffect(() => {
    fetchTasks();
  }, [client]);

  const toggleStatus = (task) => {
    const newStatus = task.status === "Pending" ? "Completed" : "Pending";
    updateTask(task._id, newStatus).then(fetchTasks);
  };

  const isOverdue = (task) =>
    task.status === "Pending" && new Date(task.due_date) < new Date();

  const filtered = tasks.filter(t =>
    filter ? t.status === filter : true
  );

  return (
    <div style={{ width: "70%" }}>
      <h3>{client.company_name}</h3>

      <Filters setFilter={setFilter} />
      <TaskForm client={client} refresh={fetchTasks} />

      {filtered.map(task => (
        <div
          key={task._id}
          style={{
            margin: 10,
            padding: 10,
            border: "1px solid",
            background: isOverdue(task) ? "#ffcccc" : "#fff"
          }}
        >
          <b>{task.title}</b>
          <p>{task.category}</p>
          <p>{task.status}</p>

          <button onClick={() => toggleStatus(task)}>
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;