
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function EventCard({ event }) {
    const navigate = useNavigate()

    const [isRegistered, setIsRegistered] = useState(false)
    const [loading, setLoading] = useState(false)

    const user = JSON.parse(localStorage.getItem("user"))
    const eventId = event._id || event.id
    const handleViewDetails = () => {
    navigate(`/events/${eventId}`)
    }
    // Check whether the student has already registered
    useEffect(() => {
        if (!user) {
            setIsRegistered(false)
            return
        }

        const checkRegistration = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/my-events/${user.id}`
                )

                const data = await response.json()

                if (response.ok) {
                    const registered = data.some(
                        registeredEvent => registeredEvent._id === eventId
                    )

                    setIsRegistered(registered)
                }
            } catch (error) {
                console.log("Error checking registration:", error)
            }
        }

        checkRegistration()
    }, [eventId, user?.id])


    return (
        <div className="event-card">
            <h3>{event.title}</h3>
            <p>{event.category}</p>
            <p>{event.description}</p>
            <p>Venue: {event.venue}</p>
            <p>Date: {String(event.date).slice(0, 10)}</p>

           
            <button onClick={handleViewDetails}>
            View Details
            </button>
        </div>
    )
}

export default EventCard
