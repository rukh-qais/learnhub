import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">LearnHub</Link>
        <div className="d-flex gap-3 align-items-center">
          <Link className="link-light" to="/courses">Courses</Link>
          {user?.role === "student" && (
            <Link className="link-light" to="/my-courses">My Courses</Link>
          )}
          {user ? (
            <button className="btn btn-outline-light btn-sm" onClick={onLogout}>Logout ({user.name})</button>
          ) : (
            <>
              <Link className="link-light" to="/login">Login</Link>
              <Link className="btn btn-warning btn-sm" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}