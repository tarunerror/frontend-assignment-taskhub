import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { refreshProfile, user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        setError("");
        await refreshProfile();
      } catch (requestError) {
        if (active) {
          setError(requestError.response?.data?.message || "Unable to load profile.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProfile();
    return () => {
      active = false;
    };
  }, [refreshProfile]);

  return (
    <main className="app-shell container py-4">
      <Navbar />

      <section className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4 p-md-5">
          <p className="eyebrow">Profile</p>
          <h1 className="h3 fw-bold mb-3">Your account</h1>

          {loading ? <p className="text-muted mb-0">Loading profile...</p> : null}
          {error ? <p className="alert alert-danger py-2">{error}</p> : null}

          {!loading && !error ? (
            <div className="d-grid gap-2">
              <p className="mb-0">
                <span className="fw-semibold">Name:</span> {user?.name}
              </p>
              <p className="mb-0">
                <span className="fw-semibold">Email:</span> {user?.email}
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
