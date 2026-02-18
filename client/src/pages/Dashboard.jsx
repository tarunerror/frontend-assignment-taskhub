import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <main className="app-shell container py-4">
      <Navbar />

      <section className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4 p-md-5">
          <p className="eyebrow">Dashboard</p>
          <h1 className="h3 fw-bold mb-3">Hello, {user?.name || "there"}</h1>
          <p className="text-muted mb-0">
            Authentication and protected routing are active. Task management UI is available in the next section.
          </p>
        </div>
      </section>
    </main>
  );
}
