
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

export default function Dashboard() {
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/')
    }

    return (
        <div className="dashboard-container">

            <div className="dashboard-card">

                <h1>Welcome Back! 🎉</h1>

                <p>You have successfully logged in.</p>

                <p className="dashboard-message">
                    We're happy to see you again!
                </p>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>

        </div>
    )
}
