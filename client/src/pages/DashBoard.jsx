import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Dashboard() {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const user = JSON.parse(localStorage.getItem("user"))

    useEffect(() => {
        if (!user) {
            navigate("/login")
            return
        }

        const fetchMyEvents = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/my-events/${user.id}`
                )

                const data = await response.json()

                if (response.ok) {
                    setEvents(data)
                }
            } catch (error) {
                console.log("Error fetching dashboard:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchMyEvents()
    }, [navigate, user?.id])

    if (!user) return null

    return (
        <div className="dashboard">

            <div className="dashboard-welcome">
                <h1>Welcome back, {user.name}!</h1>
                <p>Discover events, explore opportunities and manage your registrations.</p>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card">
                    <h2>{events.length}</h2>
                    <p>Registered Events</p>
                </div>

                <div className="stat-card">
                    <h2>Explore</h2>
                    <p>Discover new college events</p>
                </div>
            </div>

            <div className="dashboard-section">
                <h2>Your Registered Events</h2>

                {loading ? (
                    <p>Loading your events...</p>
                ) : events.length === 0 ? (
                    <div>
                        <p>You haven't registered for any events yet.</p>
                        <Link to="/events">Explore Events</Link>
                    </div>
                ) : (
                    <div className="events-container">
                        {events.map(registration => {
                            const event = registration.eventId

                            if (!event) return null

                            return (
                                <div className="event-card" key={registration._id}>
                                    <h3>{event.name}</h3>
                                    <p>Category: {event.category}</p>
                                    <p>Venue: {event.venue}</p>
                                    <p>Date: {String(event.date).slice(0, 10)}</p>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>

            <div className="dashboard-links">
                <Link to="/events">Browse Events</Link>
                <Link to="/my-events">My Registered Events</Link>
            </div>

        </div>
    )
}

export default Dashboard