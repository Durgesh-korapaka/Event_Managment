import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "../styles/eventDetails.css";

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);

  const fetchEvent = async () => {
    try {
      const { data } = await API.get(`/events/${id}`);
      setEvent(data);
      setIsRegistered(data.isRegistered || false);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching event");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    try {
      await API.post(`/registrations/${id}`);
      alert("Registered successfully 🎉");
      setIsRegistered(true);
      fetchEvent();
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  const handleCancel = async () => {
    try {
      await API.delete(`/registrations/${id}`);
      alert("Registration cancelled");
      setIsRegistered(false);
      fetchEvent();
    } catch (error) {
      alert(error.response?.data?.message || "Cancel failed");
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="page-container">
        <div className="no-items-message">Event not found</div>
      </div>
    );
  }

  const eventDate = new Date(event.date);
  const isUpcoming = eventDate > new Date();
  const statusClass = event.availableSeats === 0 ? "status-full" : 
                      event.availableSeats <= 5 ? "status-limited" : "status-available";

  return (
    <div className="page-container">
      <div className="event-details-container">
        <div className="event-info-card">
          <span className={`status-badge ${statusClass}`}>
            {event.availableSeats === 0 ? "Event Full" : `${event.availableSeats} Seats Left`}
          </span>
          
          <h2>{event.eventName}</h2>
          
          {event.description && (
            <p className="event-description">{event.description}</p>
          )}

          <div className="event-info-grid">
            <div className="event-info-item">
              <strong>📅 Date & Time</strong>
              <p>{eventDate.toLocaleString()}</p>
            </div>
            <div className="event-info-item">
              <strong>📍 Location</strong>
              <p>{event.location}</p>
            </div>
            <div className="event-info-item">
              <strong>🎤 Organizer</strong>
              <p>{event.organizer}</p>
            </div>
            <div className="event-info-item">
              <strong>🏷️ Category</strong>
              <p>{event.category || "General"}</p>
            </div>
            <div className="event-info-item">
              <strong>💺 Total Seats</strong>
              <p>{event.totalSeats || "N/A"}</p>
            </div>
            <div className="event-info-item">
              <strong>✅ Available Seats</strong>
              <p className={event.availableSeats === 0 ? "text-danger" : "text-success"}>
                {event.availableSeats}
              </p>
            </div>
          </div>

          <div className="event-actions">
            {!isRegistered ? (
              <button 
                onClick={handleRegister}
                disabled={event.availableSeats === 0}
                className={event.availableSeats === 0 ? "disabled" : ""}
              >
                {event.availableSeats === 0 ? "Event is Full" : "Register Now"}
              </button>
            ) : (
              <button onClick={handleCancel} className="cancel-btn">
                Cancel Registration
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;