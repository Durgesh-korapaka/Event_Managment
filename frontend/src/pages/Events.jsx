import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import "../styles/events.css";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchEvents = async () => {
    try {
      const { data } = await API.get(
        `/events?page=${page}&limit=5&search=${search}`
      );
      setEvents(data.events);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.log("Error fetching events");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [page, search]);

  const getStatusBadge = (availableSeats) => {
    if (availableSeats === 0) return "status-full";
    if (availableSeats <= 5) return "status-limited";
    return "status-available";
  };

  return (
    <div className="page-container">
      <div className="events-page-header">
        <h2>Explore Events</h2>
        <p>Discover and register for amazing events happening near you</p>
      </div>

      {/* 🔍 Search */}
      <div className="search-container">
        <input
          placeholder="🔍 Search events by name, location..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
      </div>

      {/* 📋 Event List */}
      {events.length === 0 ? (
        <div className="no-items-message">
          No events found. Try adjusting your search.
        </div>
      ) : (
        <div className="events-container">
          {events.map((event) => (
            <div key={event._id} className="event-card">
              <div className="event-card-header">
                <h3>{event.eventName}</h3>
                <span className={`status-badge ${getStatusBadge(event.availableSeats)}`}>
                  {event.availableSeats === 0 ? "Full" : event.availableSeats + " seats"}
                </span>
              </div>

              <div className="event-details">
                <div className="event-detail-item">
                  <strong>📍 Location:</strong>
                  <span>{event.location}</span>
                </div>
                <div className="event-detail-item">
                  <strong>📅 Date:</strong>
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="event-card-footer">
                <div className="event-seat-info">
                  Seats Available: <strong>{event.availableSeats}</strong>
                </div>
                <Link to={`/events/${event._id}`} className="event-detail-link">
                  <button>View Details →</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 📄 Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            ← Previous
          </button>

          <span>Page {page} of {totalPages}</span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default Events;