import React, { useState } from "react";
import { createTask } from "../services/api";

function TaskForm({ client, refresh }) {
  const [task, setTask] = useState({ title: "", category: "" });

  const submit = () => {
    createTask({
      ...task,
      client_id: client._id,
      due_date: new Date()
    }).then(() => {
      refresh();
      setTask({ title: "", category: "" });
    });
  };

  return (
    <div>
      <input
        placeholder="Title"
        value={task.title}
        onChange={e => setTask({ ...task, title: e.target.value })}
      />
      <button onClick={submit}>Add</button>
    </div>
  );
}

export default TaskForm;