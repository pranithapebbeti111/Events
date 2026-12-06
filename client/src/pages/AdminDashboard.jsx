import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"





function AdminDashboard() {
    const { user, token, logout } = useAuth()
    const navigate = useNavigate()

    const [event, setEvent] = useState({
        name: "",
        category: "",
        description: "",
        venue: "",
        date: "",
        availableSeats: ""
    })

    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)
    const [registrations, setRegistrations] = useState([])
    const [registrationLoading, setRegistrationLoading] = useState(true)
    const [registrationError, setRegistrationError] = useState("")
    const [selectedEventId, setSelectedEventId] = useState("all")
    const [visibleCount, setVisibleCount] = useState(1)

    useEffect(() => {
        const fetchRegistrations = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/admin/registrations",
                    {
                        headers: {
                            "Authorization": `Bearer ${token}`
                        }
                    }
                )

                const data = await response.json()

                if (response.ok) {
                    setRegistrations(data)
                } else {
                    setRegistrationError(data.message || "Failed to fetch registrations")
                }
            } catch (error) {
                setRegistrationError("Unable to connect to server")
            } finally {
                setRegistrationLoading(false)
            }
        }

        if (token) {
            fetchRegistrations()
        }
    }, [token])
    const filteredRegistrations = selectedEventId === "all"
    ? registrations
    : registrations.filter(
        registration => registration.eventId?._id === selectedEventId
    )

const uniqueEvents = [
    ...new Map(
        registrations
            .filter(registration => registration.eventId)
            .map(registration => [
                registration.eventId._id,
                registration.eventId
            ])
    ).values()
]
    const handleChange = (e) => {
        setEvent({
            ...event,
            [e.target.name]: e.target.value
        })
    }

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage("")
        setLoading(true)

        try {
            const response = await fetch("http://localhost:5000/api/events", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...event,
                    availableSeats: Number(event.availableSeats)
                })
            })

            const data = await response.json()

            if (response.ok) {
                setMessage("Event added successfully!")

                setEvent({
                    name: "",
                    category: "",
                    description: "",
                    venue: "",
                    date: "",
                    availableSeats: ""
                })
            } else {
                setMessage(data.message || "Failed to add event")
            }
        } catch (error) {
            setMessage("Unable to connect to server")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="admin-page">

            <div className="admin-header">
                <div>
                    <h2>College Events Admin</h2>
                    <p>Manage your college events</p>
                </div>

                <div className="admin-profile">
                    <span>Welcome, {user?.name || "Admin"}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </div>

            <div className="admin-content">

                <div className="admin-welcome">
                    <span className="admin-tag">ADMIN PANEL</span>
                    <h1>Event Management</h1>
                    <p>Create and publish new events for students.</p>
                </div>

                <div className="admin-form-card">

                    <div className="admin-form-heading">
                        <div className="admin-form-icon">＋</div>
                        <div>
                            <h2>Add New Event</h2>
                            <p>Enter the details of your upcoming event.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="admin-form">

                        <div className="admin-form-grid">

                            <div className="admin-field">
                                <label>Event Name *</label>
                                <input
                                    name="name"
                                    placeholder="e.g. Tech Fest 2026"
                                    value={event.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="admin-field">
                                <label>Category *</label>
                                <select
                                    name="category"
                                    value={event.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Technical">Technical</option>
                                    <option value="Workshop">Workshop</option>
                                    <option value="Cultural">Cultural</option>
                                    <option value="Sports">Sports</option>
                                </select>
                            </div>

                            <div className="admin-field full-width">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    placeholder="Describe your event..."
                                    value={event.description}
                                    onChange={handleChange}
                                    rows="4"
                                />
                            </div>

                            <div className="admin-field">
                                <label>Venue *</label>
                                <input
                                    name="venue"
                                    placeholder="Enter event venue"
                                    value={event.venue}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="admin-field">
                                <label>Event Date *</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={event.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="admin-field">
                                <label>Available Seats *</label>
                                <input
                                    type="number"
                                    name="availableSeats"
                                    placeholder="Enter number of seats"
                                    min="1"
                                    value={event.availableSeats}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        {message && (
                            <p className="admin-message">{message}</p>
                        )}

                        <div className="admin-form-actions">
                            <button
                                type="button"
                                className="admin-clear-button"
                                onClick={() => {
                                    setEvent({
                                        name: "",
                                        category: "",
                                        description: "",
                                        venue: "",
                                        date: "",
                                        availableSeats: ""
                                    })
                                    setMessage("")
                                }}
                            >
                                Clear Form
                            </button>

                            <button
                                type="submit"
                                className="admin-submit-button"
                                disabled={loading}
                            >
                                {loading ? "Adding..." : "+ Add Event"}
                            </button>
                        </div>

                    </form>
                </div>
                {/* ALL REGISTRATIONS */}
                <div className="admin-registrations">

                     <div className="admin-registrations-heading">
        <h2>Student Registrations</h2>
    </div>

    <div className="registration-filter">
        <label>Select Event</label>

        <select
            value={selectedEventId}
            onChange={(e) => {
                setSelectedEventId(e.target.value)
                setVisibleCount(1)
            }}
        >
            <option value="all">All Events</option>

            {uniqueEvents.map(event => (
                <option key={event._id} value={event._id}>
                    {event.name}
                </option>
            ))}
        </select>
    </div>

    <div className="registration-count">
        <h3>Total Registrations: {filteredRegistrations.length}</h3>
    </div>


                    {registrationLoading ? (
    <p>Loading registrations...</p>
) : registrationError ? (
    <p>{registrationError}</p>
) : filteredRegistrations.length === 0 ? (
    <p>No registrations found for this event.</p>
) : (
    <>
        <div className="registration-table-container">
            <table className="registration-table">
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Email</th>
                        <th>Event</th>
                        <th>Registered On</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredRegistrations
                        .slice(0, visibleCount)
                        .map(registration => (
                            <tr key={registration._id}>
                                <td>
                                    {registration.studentId?.name || "Unavailable"}
                                </td>

                                <td>
                                    {registration.studentId?.email || "Unavailable"}
                                </td>

                                <td>
                                    {registration.eventId?.name || "Event Unavailable"}
                                </td>

                                <td>
                                    {registration.registeredAt
                                        ? new Date(registration.registeredAt).toLocaleDateString()
                                        : "-"}
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>

        {visibleCount < filteredRegistrations.length && (
            <button
                className="show-more-button"
                onClick={() => setVisibleCount(prev => Math.min(prev + 5, filteredRegistrations.length))}
            >
                Show More
            </button>
        )}

        {visibleCount > 1 && (
            <button
                className="show-less-button"
                onClick={() => setVisibleCount(prev => Math.max(prev - 5, 1))}
            >
                Show Less
            </button>
        )}
    </>
)}
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard