import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Tickets.css";

const Tickets = ({ env }) => {
  const [tasks, setTasks] = useState([]);
  const devApiBase = process.env.REACT_APP_DEV_API_URL || "http://localhost:3001";
  const prodApiBase = process.env.REACT_APP_PROD_API_URL || "http://localhost:3002";
  const apiUrl = env === "dev" ? `${devApiBase}/api/tickets` : `${prodApiBase}/api/tickets`;
  useEffect(() => {
    axios
      .get(apiUrl)
      .then((response) => setTasks(response.data.tasks))
      .catch((error) => console.error("Error fetching data:", error));
  }, [env]);

  return (
    <div className="tickets-container">
      <h1>{env.toUpperCase()} Tickets</h1>
      <div className="task-container">
        <div className="column completed">
          <h2>Completed Tickets</h2>
          <ul>
            {tasks.filter(task => task.completed).map((task, index) => (
              <li key={index} className="task-item">
                {task.title} ({task.description})
                <br />
                <span className="created-at">Created At: {task.created_at}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="column pending">
          <h2>Pending Tickets</h2>
          <ul>
            {tasks.filter(task => !task.completed).map((task, index) => (
              <li key={index} className="task-item">
                {task.title} ({task.description})
                <br />
                <span className="created-at">Created At: {task.created_at}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
