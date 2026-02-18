import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isDashboard = location.pathname === "/dashboard";
  const isProfile = location.pathname === "/profile";

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg app-navbar border rounded-4 px-3 py-2 mb-4">
      <span className="navbar-brand fw-bold">TaskHub</span>
      <div className="ms-auto d-flex align-items-center gap-2">
        <Link className={`btn btn-sm ${isDashboard ? "btn-primary" : "btn-outline-primary"}`} to="/dashboard">
          Dashboard
        </Link>
        <Link className={`btn btn-sm ${isProfile ? "btn-primary" : "btn-outline-primary"}`} to="/profile">
          Profile
        </Link>
        <span className="small text-muted d-none d-md-inline">{user?.name}</span>
        <button className="btn btn-sm btn-outline-danger" onClick={handleLogout} type="button">
          Logout
        </button>
      </div>
    </nav>
  );
}
