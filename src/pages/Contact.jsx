
import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    setSubmitted(true)

    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="page-container">
      <h1>Contact Us</h1>

      <p>Have any questions or suggestions? Send us a message.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            rows="5"
          />
        </div>

        <button type="submit">Send Message</button>
      </form>

      {submitted && (
        <p className="success-message">
          Thank you! Your message has been submitted.
        </p>
      )}
    </div>
  )
}
