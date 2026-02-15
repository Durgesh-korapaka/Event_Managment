import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [upcoming, setUpcoming] = useState([]);
  const [past, setPast] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRegistrations = async () => {
    try {
      const { data } = await API.get("/registrations/my");
      setUpcoming(data.upcoming);
      setPast(data.past);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching dashboard");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="page-container dashboard-container">
      <div className="dashboard-header">
        <h2>My Dashboard</h2>
        <p>Track your upcoming and past events</p>
      </div>

      {/* 🔵 Upcoming Events */}
      <div className="dashboard-section">
        <h3>📅 Upcoming Events</h3>
        {upcoming.length === 0 ? (
          <div className="no-items-message">
            No upcoming events. <a href="/events">Explore events →</a>
          </div>
        ) : (
          <div className="registrations-list">
            {upcoming.map((item) => (
              <div key={item._id} className="registration-card upcoming-card">
                <h4>{item.eventId.eventName}</h4>
                <p>
                  <strong>📅 Date:</strong>{" "}
                  {new Date(item.eventId.date).toLocaleDateString()}
                </p>
                <p>
                  <strong>🕐 Time:</strong>{" "}
                  {new Date(item.eventId.date).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p>
                  <strong>📍 Location:</strong> {item.eventId.location}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 🔴 Past Events */}
      <div className="dashboard-section">
        <h3>✅ Past Events</h3>
        {past.length === 0 ? (
          <div className="no-items-message">
            No past events yet. Attend your first event!
          </div>
        ) : (
          <div className="registrations-list">
            {past.map((item) => (
              <div key={item._id} className="registration-card past-card">
                <h4>{item.eventId.eventName}</h4>
                <p>
                  <strong>📅 Date:</strong>{" "}
                  {new Date(item.eventId.date).toLocaleDateString()}
                </p>
                <p>
                  <strong>🕐 Time:</strong>{" "}
                  {new Date(item.eventId.date).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p>
                  <strong>📍 Location:</strong> {item.eventId.location}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;