import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import api from "../lib/api";

const profileSchema = z.object({
  email: z.string().email("Enter a valid email"),
  name: z.string().trim().min(1, "Name is required"),
});

export default function Profile() {
  const { refreshProfile, user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      email: "",
      name: "",
    },
  });

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        setError("");
        const profile = await refreshProfile();
        if (active) {
          reset({
            email: profile.email || "",
            name: profile.name || "",
          });
        }
      } catch (requestError) {
        if (active) {
          setError(
            requestError.response?.data?.message || "Unable to load profile.",
          );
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
  }, [refreshProfile, reset]);

  const onSubmit = async (values) => {
    setError("");
    setSuccess("");
    try {
      await api.patch("/profile", values);
      const nextProfile = await refreshProfile();
      reset({
        email: nextProfile.email || "",
        name: nextProfile.name || "",
      });
      setSuccess("Profile updated successfully.");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Unable to update profile.",
      );
    }
  };

  return (
    <main className="app-shell container py-4 animate-fade-in">
      <Navbar />

      <section className="card border-0 shadow-lg rounded-4 overflow-hidden">
        <div className="card-header bg-primary text-white p-5 text-center position-relative overflow-hidden">
          <div className="position-relative z-1">
            <div className="bg-white text-primary rounded-circle d-inline-flex align-items-center justify-content-center shadow-lg mb-3" style={{ width: 80, height: 80, fontSize: "2.5rem" }}>
              {(user?.name || "U")[0].toUpperCase()}
            </div>
            <h1 className="h3 fw-bold mb-1">{user?.name}</h1>
            <p className="opacity-75 mb-0">{user?.email}</p>
          </div>
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-white opacity-10" style={{ transform: "rotate(15deg) scale(2)" }}></div>
        </div>

        <div className="card-body p-4 p-md-5">
          <div className="mx-auto" style={{ maxWidth: 640 }}>
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h2 className="h5 fw-bold mb-0">Profile Settings</h2>
              <span className="badge bg-light text-muted border">Personal Info</span>
            </div>

            {loading ? (
              <p className="text-muted mb-0 text-center py-5">Loading profile...</p>
            ) : null}
            {error ? <p className="alert alert-danger py-2 rounded-3 small"><span className="me-2">⚠️</span> {error}</p> : null}
            {success ? (
              <p className="alert alert-success py-2 mt-3 mb-0 rounded-3 small"><span className="me-2">✅</span> {success}</p>
            ) : null}

            {!loading && !error ? (
              <form className="d-grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                <div className="form-floating">
                  <input
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    id="fullName"
                    placeholder="Full Name"
                    type="text"
                    {...register("name")}
                  />
                  <label htmlFor="fullName">Full Name</label>
                  {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                </div>

                <div className="form-floating">
                  <input
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    id="emailAddress"
                    placeholder="name@example.com"
                    type="email"
                    {...register("email")}
                  />
                  <label htmlFor="emailAddress">Email Address</label>
                  {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                </div>

                <div className="d-flex align-items-center justify-content-end gap-3 pt-2">
                   <button
                    className="btn btn-light text-muted fw-bold px-4"
                    disabled={isSubmitting}
                    type="button"
                    onClick={() => reset()}
                  >
                    Reset
                  </button>
                  <button
                    className="btn btn-primary px-4 fw-bold shadow-sm"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
