import React from "react";

function Filters({ setFilter }) {
  return (
    <select onChange={(e) => setFilter(e.target.value)}>
      <option value="">All</option>
      <option value="Pending">Pending</option>
      <option value="Completed">Completed</option>
    </select>
  );
}

export default Filters;