import { useState, useEffect } from 'react'
import './Feedback.css'

function Feedback() {
  const [feedbacks, setFeedbacks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    rating: 5,
    message: ''
  })

  useEffect(() => {
    fetch('http://localhost:8080/api/feedback')
      .then(response => response.json())
      .then(data => setFeedbacks(data))
      .catch(error => console.error('Error fetching feedback:', error))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams({
      customerName: formData.customerName,
      email: formData.email,
      rating: formData.rating,
      message: formData.message
    })

    fetch(`http://localhost:8080/api/feedback?${params}`, {
      method: 'POST'
    })
      .then(response => response.json())
      .then(newFeedback => {
        setFeedbacks([...feedbacks, newFeedback])
        setFormData({ customerName: '', email: '', rating: 5, message: '' })
        setShowForm(false)
        alert('Thank you for your feedback! ☕')
      })
      .catch(error => console.error('Error submitting feedback:', error))
  }

  return (
    <div className="feedback-section">
      <h2>💬 Customer Feedback & Testimonials</h2>
      
      <button 
        className="add-feedback-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? '✕ Close' : '✍️ Share Your Experience'}
      </button>

      {showForm && (
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-group-feedback">
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
          </div>

          <div className="form-group-feedback">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
            />
          </div>

          <div className="form-group-feedback">
            <select name="rating" value={formData.rating} onChange={handleChange}>
              <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
              <option value={4}>⭐⭐⭐⭐ Good</option>
              <option value={3}>⭐⭐⭐ Average</option>
              <option value={2}>⭐⭐ Poor</option>
              <option value={1}>⭐ Awful</option>
            </select>
          </div>

          <div className="form-group-feedback">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your experience at Brew Haven Cafe..."
              rows="4"
              required
            />
          </div>

          <button type="submit" className="submit-feedback-btn">Submit Feedback</button>
        </form>
      )}

      <div className="feedbacks-list">
        {feedbacks.length === 0 ? (
          <p className="no-feedbacks">Be the first to share your experience with us! ☕</p>
        ) : (
          <>
            <p className="feedback-count">Total Feedback: {feedbacks.length}</p>
            {feedbacks.map(feedback => (
              <div key={feedback.id} className="feedback-item">
                <div className="feedback-header">
                  <strong>{feedback.customerName}</strong>
                  <span className="feedback-rating">{'⭐'.repeat(feedback.rating)}</span>
                </div>
                <p className="feedback-message">{feedback.message}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

export default Feedback