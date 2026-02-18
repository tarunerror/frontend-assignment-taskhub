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
    <main className="app-shell container py-4">
      <Navbar />

      <section className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4 p-md-5">
          <p className="eyebrow">Profile</p>
          <h1 className="h3 fw-bold mb-3">Your account</h1>

          {loading ? (
            <p className="text-muted mb-0">Loading profile...</p>
          ) : null}
          {error ? <p className="alert alert-danger py-2">{error}</p> : null}

          {!loading && !error ? (
            <form className="d-grid gap-3" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  type="text"
                  {...register("name")}
                />
                {errors.name ? (
                  <p className="text-danger small mt-1 mb-0">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  type="email"
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="text-danger small mt-1 mb-0">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-primary"
                  disabled={isSubmitting}
                  type="submit"
                >
                  {isSubmitting ? "Saving..." : "Save changes"}
                </button>
                <small className="text-muted">Current user: {user?.name}</small>
              </div>
            </form>
          ) : null}
          {success ? (
            <p className="alert alert-success py-2 mt-3 mb-0">{success}</p>
          ) : null}
        </div>
      </section>
    </main>
  );
}
