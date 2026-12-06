import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function EventRegistration() {
    const { id } = useParams()
    const { user } = useAuth()

    const [event, setEvent] = useState(null)
    const [formData, setFormData] = useState({})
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

console.log("All Events:", data)
console.log("Selected Event:", selectedEvent)
console.log("Registration Fields:", selectedEvent?.registrationFields)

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

    const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
        ...prev,
        [name]: value
    }))
}

    const handleSubmit = async (e) => {
    e.preventDefault()

    try {
        console.log("Form Data:", formData)
        const response = await fetch(
            "http://localhost:5000/api/registrations",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    studentId: user.id,
                    eventId: id,
                    formResponses: formData
                })
            }
        )

        const data = await response.json()

        if (response.ok) {
            alert("Registration successful!")
        } else {
            alert(data.message || "Registration failed")
        }

    } catch (error) {
        console.log("Registration error:", error)
        alert("Unable to connect to server")
    }
}

    if (loading) return <h2>Loading registration form...</h2>
    if (!event) return <h2>Event not found</h2>

    if (!user) {
        return <h2>Please login to register for this event.</h2>
    }

    return (
    <div className="registration-page">
        <div className="registration-card">

            <div className="registration-header">
                <span className="registration-tag">EVENT REGISTRATION</span>
                <h1>{event.name}</h1>
                <p>Fill in the details below to complete your registration.</p>
            </div>

            <div className="participation-info">
                <div>
                    <strong>Participation Type</strong>
                    <p>{event.participationType}</p>
                </div>

                {event.participationType === "Team" && (
                    <div>
                        <strong>Team Size</strong>
                        <p>{event.teamSize} Members</p>
                    </div>
                )}
            </div>

            <form onSubmit={handleSubmit} className="registration-form">

                <h2>Participant Details</h2>

                {event.registrationFields?.map((field) => (
                    <div key={field.name} className="registration-field">
                        <label htmlFor={field.name}>
                            {field.label}
                            {field.required && <span className="required">*</span>}
                        </label>

                        {field.type === "select" ? (
                            <select
                                id={field.name}
                                name={field.name}
                                value={formData[field.name] || ""}
                                onChange={handleChange}
                                required={field.required}
                            >
                                <option value="">Select {field.label}</option>

                                {field.options?.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <input
                                id={field.name}
                                type={field.type}
                                name={field.name}
                                value={formData[field.name] || ""}
                                onChange={handleChange}
                                required={field.required}
                            />
                        )}
                    </div>
                ))}

                <button type="submit" className="registration-submit">
                    Submit Registration
                </button>

            </form>
        </div>
    </div>
)
}

export default EventRegistration