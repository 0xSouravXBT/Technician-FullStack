import React, { useState } from 'react'


const Login = () => {
  // Toggle between login and signup
  const [state, setState] = useState('Sign Up')

  // Form input states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  // Simple submit handler (no backend)
  const onSubmitHandler = (event) => {
    event.preventDefault()
    if (state === 'Sign Up') {
      alert(`Registered with:\nName: ${name}\nEmail: ${email}\nPassword: ${password}`)
    } else {
      alert(`Logged in with:\nEmail: ${email}\nPassword: ${password}`)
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