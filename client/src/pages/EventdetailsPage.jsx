import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"

function EventdetailsPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [event, setEvent] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/events")
                const data = await response.json()

                if (response.ok) {
                    const selectedEvent = data.find(
                        event => event._id === id
                    )
                    setEvent(selectedEvent || null)
                }
            } catch (error) {
                console.log("Error fetching event:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchEvent()
    }, [id])

    if (loading) {
        return <h2>Loading event details...</h2>
    }

    if (!event) {
        return <h1>Event not found</h1>
    }

    return (
    <div className="event-details-page">
        <div className="event-details-card">

            <span className="event-details-tag">{event.category}</span>

            <h1>{event.name}</h1>

            <div className="event-info-grid">
                <div className="event-info-item">
                    <span>📅 Date</span>
                    <p>{String(event.date).slice(0, 10)}</p>
                </div>

                <div className="event-info-item">
                    <span>📍 Venue</span>
                    <p>{event.venue}</p>
                </div>

                <div className="event-info-item">
                    <span>👥 Participation</span>
                    <p>{event.participationType}</p>
                </div>

                {event.participationType === "Team" && (
                    <div className="event-info-item">
                        <span>Team Size</span>
                        <p>{event.teamSize} Members</p>
                    </div>
                )}
            </div>

            <div className="event-description">
                <h2>About This Event</h2>
                <p>{event.description}</p>
            </div>

            <button
                className="event-register-button"
                onClick={() => navigate(`/register/${event._id}`)}
            >
                Register for Event →
            </button>

        </div>
    </div>
)
}

export default EventdetailsPage