import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsPending(true);

    try {
      const data = await loginUser({ email, password });
      login(data.accessToken);
      navigate('/stories');
    } catch {
      setError('Invalid email or password.');
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section className="page-card">
      <div className="page-card__intro">
        <p className="page-card__eyebrow">Welcome back</p>
        <h1>Login</h1>
        <p className="page-card__text">Sign in to access your story collection.</p>
      </div>

      {error && (
        <p role="alert" className="inline-error">
          {error}
        </p>
      )}

      <form className="story-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn" disabled={isPending}>
            {isPending ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </form>
    </section>
  );
}
