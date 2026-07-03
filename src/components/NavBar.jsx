import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/stories');
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink className="navbar__brand" to="/stories">
        <span className="brand-mark">✦</span>
        <span>StorySpace</span>
      </NavLink>

      <div className="navbar__links">
        <NavLink
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          to="/stories"
        >
          Stories
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          to="/stories/new"
        >
          Add Story
        </NavLink>

        {!isAuthenticated && (
          <NavLink
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            to="/login"
          >
            Login
          </NavLink>
        )}
      </div>

      <div className="navbar__user">
        {isAuthenticated ? (
          <>
            <span className="nav-user-label">
              Welcome back, {user?.email ?? 'User'}
            </span>
            <button className="nav-link nav-logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <span className="nav-user-label">Guest User</span>
        )}
      </div>
    </nav>
  );
}
