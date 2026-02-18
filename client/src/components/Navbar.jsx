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
    <nav className="navbar navbar-expand-lg app-navbar rounded-4 px-4 py-3 mb-4 sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/dashboard">
          <span className="bg-primary text-white rounded-3 d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>T</span>
          <span>TaskHub</span>
        </Link>
        
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <div className="ms-auto d-flex align-items-center gap-3">
            <div className="d-flex gap-1 bg-light p-1 rounded-pill border">
              <Link 
                className={`btn btn-sm rounded-pill px-3 ${isDashboard ? "btn-white shadow-sm fw-bold" : "text-muted hover-bg-white"}`} 
                to="/dashboard"
              >
                Dashboard
              </Link>
              <Link 
                className={`btn btn-sm rounded-pill px-3 ${isProfile ? "btn-white shadow-sm fw-bold" : "text-muted hover-bg-white"}`} 
                to="/profile"
              >
                Profile
              </Link>
            </div>
            
            <div className="d-flex align-items-center gap-3 border-start ps-3 ms-2">
              <div className="d-flex flex-column align-items-end lh-1 d-none d-md-flex">
                <span className="small fw-bold">{user?.name}</span>
                <span className="text-muted" style={{ fontSize: "0.7rem" }}>User</span>
              </div>
              <button 
                className="btn btn-sm btn-light text-danger bg-danger bg-opacity-10 border-0 rounded-circle d-flex align-items-center justify-content-center" 
                onClick={handleLogout} 
                style={{ width: 32, height: 32 }}
                title="Logout"
                type="button"
              >
                ⏻
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
