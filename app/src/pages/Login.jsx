import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register, login } from '../api/auth'


const Login = () => {
  // Toggle between login and signup
  const [state, setState] = useState('Sign Up')

  // Form input states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  // message from server or validation
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  // backend availability
  const [serverUp, setServerUp] = useState(true)

  // perform simple ping on mount to detect whether API is reachable
  React.useEffect(() => {
    fetch('/api')         // hit the new health endpoint
      .then(res => {
        if (!res.ok) {
          setServerUp(false);
        }
      })
      .catch(() => {
        setServerUp(false);
      });
  }, []);

  // submit handler with backend integration
  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setMessage(null)
    setError(null)

    if (!serverUp) {
      setError('Unable to contact backend server; make sure it is running.')
      return;
    }

    try {
      if (state === 'Sign Up') {
        const data = await register({ name, email, password })
        setMessage('Registration successful, you can now login.')
        // optionally clear form or switch to login state
        setState('Login')
        setPassword('')
      } else {
        const data = await login({ email, password })
        setMessage(`Welcome back, ${data.user.name || data.user.email}`)
        // store user info locally if needed
        localStorage.setItem('user', JSON.stringify(data.user))
        // redirect to home page
        navigate('/')
      }
    } catch (err) {
      setError(err.message || 'Something went wrong')
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <form 
        onSubmit={onSubmitHandler} 
        className="p-4 shadow rounded bg-white" 
        style={{ minWidth: '400px', maxWidth: '700px' }}
      >
        {/* Title */}
        <h3 className="mb-2">
          {state === 'Sign Up' ? "Create Account" : "Login"}
        </h3>
        <p className="text-muted mb-4">
          Please {state === 'Sign Up' ? "create an account" : "login"} to continue
        </p>
        {!serverUp && <div className="alert alert-warning">⚠️ Backend server unreachable; start the Node app on port 5000.</div>}
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Show name input only in Sign Up mode */}
        {state === 'Sign Up' && (
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        {/* Email Input */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password Input */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary w-100">
          {state === 'Sign Up' ? "Create Account" : "Login"}
        </button>

        {/* Toggle between Login and Signup */}
        <div className="mt-3 text-center">
          {state === 'Sign Up' ? (
            <p>
              Already have an account?{" "}
              <span 
                className="text-primary text-decoration-underline" 
                role="button" 
                onClick={() => setState('Login')}
              >
                Login here
              </span>
            </p>
          ) : (
            <p>
              Create an account?{" "}
              <span 
                className="text-primary text-decoration-underline" 
                role="button" 
                onClick={() => setState('Sign Up')}
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default Login