import React, { useState } from "react";
import ClientList from "./components/ClientList";
import TaskList from "./components/TaskList";

function App() {
  const [selectedClient, setSelectedClient] = useState(null);

  return (
    <div style={{ display: "flex", padding: 20 }}>
      <ClientList onSelect={setSelectedClient} />
      {selectedClient && <TaskList client={selectedClient} />}
    </div>
  );
}

export default App;