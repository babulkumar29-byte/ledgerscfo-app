import React, { useEffect, useState } from "react";
import { getClients } from "../services/api";

function ClientList({ onSelect }) {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    getClients().then(res => setClients(res.data));
  }, []);

  return (
    <div style={{ width: "30%" }}>
      <h3>Clients</h3>
      {clients.map(c => (
        <div key={c._id} onClick={() => onSelect(c)}>
          {c.company_name}
        </div>
      ))}
    </div>
  );
}

export default ClientList;