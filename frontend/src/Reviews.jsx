import { useState, useEffect } from 'react'
import './Reviews.css'

function Reviews({ productId, onAddReview }) {
  const [reviews, setReviews] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    customerName: '',
    rating: 5,
    comment: ''
  })

  useEffect(() => {
    fetch(`http://localhost:8080/api/reviews?productId=${productId}`)
      .then(response => response.json())
      .then(data => setReviews(data))
      .catch(error => console.error('Error fetching reviews:', error))
  }, [productId])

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
      productId: productId,
      customerName: formData.customerName,
      rating: formData.rating,
      comment: formData.comment
    })

    fetch(`http://localhost:8080/api/reviews?${params}`, {
      method: 'POST'
    })
      .then(response => response.json())
      .then(newReview => {
        setReviews([...reviews, newReview])
        setFormData({ customerName: '', rating: 5, comment: '' })
        setShowForm(false)
      })
      .catch(error => console.error('Error adding review:', error))
  }

  return (
    <div className="reviews-section">
      <h3>⭐ Customer Reviews ({reviews.length})</h3>
      
      <button 
        className="add-review-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? '✕ Close' : '+ Add Review'}
      </button>

      {showForm && (
        <form className="review-form" onSubmit={handleSubmit}>
          <div className="form-group-small">
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
          </div>

          <div className="form-group-small">
            <select name="rating" value={formData.rating} onChange={handleChange}>
              <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
              <option value={4}>⭐⭐⭐⭐ Good</option>
              <option value={3}>⭐⭐⭐ Average</option>
              <option value={2}>⭐⭐ Poor</option>
              <option value={1}>⭐ Awful</option>
            </select>
          </div>

          <div className="form-group-small">
            <textarea
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              placeholder="Your review..."
              rows="3"
              required
            />
          </div>

          <button type="submit" className="submit-review-btn">Post Review</button>
        </form>
      )}

      <div className="reviews-list">
        {reviews.length === 0 ? (
          <p className="no-reviews">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map(review => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <strong>{review.customerName}</strong>
                <span className="rating">{'⭐'.repeat(review.rating)}</span>
              </div>
              <p className="review-comment">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Reviews