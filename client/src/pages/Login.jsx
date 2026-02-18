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
          <div className="text-center mb-4">
            <span className="bg-primary text-white rounded-3 d-inline-flex align-items-center justify-content-center shadow-sm mb-3" style={{ width: 48, height: 48, fontSize: "1.5rem" }}>T</span>
            <h1 className="h3 fw-bold mb-1">Welcome back</h1>
            <p className="text-muted">Sign in to manage your tasks effectively</p>
          </div>

          <form className="d-grid gap-3" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-floating">
              <input 
                className={`form-control ${errors.email ? "is-invalid" : ""}`} 
                id="email" 
                placeholder="name@example.com" 
                type="email" 
                {...register("email")} 
              />
              <label htmlFor="email">Email address</label>
              {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
            </div>

            <div className="form-floating">
              <input 
                className={`form-control ${errors.password ? "is-invalid" : ""}`} 
                id="password" 
                placeholder="Password" 
                type="password" 
                {...register("password")} 
              />
              <label htmlFor="password">Password</label>
              {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
            </div>

            {serverError && <div className="alert alert-danger py-2 small d-flex align-items-center"><span className="me-2">⚠️</span> {serverError}</div>}

            <button className="btn btn-primary py-3 fw-bold shadow-sm" disabled={isSubmitting} type="submit">
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                  Signing in...
                </>
              ) : "Sign In"}
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-muted small mb-0">
              Don't have an account?{" "}
              <Link className="fw-bold text-decoration-none" to="/register">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
