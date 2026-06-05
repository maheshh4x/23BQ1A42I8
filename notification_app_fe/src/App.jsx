import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    // Temporary data from API response
    const data = [
      {
        ID: "121",
        Type: "Event",
        Message: "farewell",
        Timestamp: "2026-06-04 17:21:16",
      },
      {
        ID: "122",
        Type: "Result",
        Message: "end-sem",
        Timestamp: "2026-06-04 21:51:01",
      },
      {
        ID: "123",
        Type: "Placement",
        Message: "Microsoft Corporation hiring",
        Timestamp: "2026-06-04 14:48:16",
      },
    ];

    setNotifications(data);
  }, []);

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((item) => item.Type === filter);

  return (
    <div className="container">
      <h1>Notification Dashboard</h1>

      <div className="filters">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Event")}>Events</button>
        <button onClick={() => setFilter("Placement")}>Placements</button>
        <button onClick={() => setFilter("Result")}>Results</button>
      </div>

      <div className="notifications">
        {filteredNotifications.map((item) => (
          <div className="card" key={item.ID}>
            <h3>{item.Type}</h3>
            <p>{item.Message}</p>
            <small>{item.Timestamp}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;