import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../context/AuthContext";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function Login() {
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values) => {
    setServerError("");
    try {
      await login(values);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setServerError(error.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card card border-0 shadow-lg">
        <div className="card-body p-4 p-md-5">
          <p className="eyebrow">Welcome back</p>
          <h1 className="h3 fw-bold mb-3">Sign in to your dashboard</h1>
          <p className="text-muted mb-4">Use your registered email and password.</p>

          <form className="d-grid gap-3" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="form-label">Email</label>
              <input className="form-control" placeholder="you@example.com" type="email" {...register("email")} />
              {errors.email && <p className="text-danger small mt-1 mb-0">{errors.email.message}</p>}
            </div>
            <div>
              <label className="form-label">Password</label>
              <input className="form-control" placeholder="********" type="password" {...register("password")} />
              {errors.password && <p className="text-danger small mt-1 mb-0">{errors.password.message}</p>}
            </div>

            {serverError && <p className="alert alert-danger py-2 mb-0">{serverError}</p>}

            <button className="btn btn-primary py-2 fw-semibold" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-4 mb-0 text-muted">
            New user?{" "}
            <Link className="fw-semibold" to="/register">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
