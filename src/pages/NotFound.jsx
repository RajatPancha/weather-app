
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-container not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <p>The page you are looking for does not exist.</p>

      <Link to="/">Return to Home</Link>
    </div>
  )
}
