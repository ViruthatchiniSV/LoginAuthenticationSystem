import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function OAuthSuccess() {
    const navigate = useNavigate()

    useEffect(() => {
        const params = new URLSearchParams(
            window.location.hash.substring(1)
        )

        const token = params.get('token')

        if (token) {
            localStorage.setItem('token', token)

            window.history.replaceState(
                null,
                '',
                window.location.pathname
            )

            // Automatically navigate after token is saved
            setTimeout(() => {
                navigate('/dashboard', { replace: true })
            }, 300)
        } else {
            navigate('/', { replace: true })
        }
    }, [navigate])

    return (
        <div style={{ textAlign: 'center', padding: '40px' }}>
            <h2>Google Login Successful!</h2>
            <p>Redirecting to your dashboard...</p>
        </div>
    )
}