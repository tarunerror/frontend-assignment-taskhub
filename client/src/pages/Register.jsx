import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../context/AuthContext";

const registerSchema = z
  .object({
    email: z.string().email("Enter a valid email"),
    name: z.string().trim().min(1, "Name is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function Register() {
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async ({ confirmPassword, ...values }) => {
    setServerError("");
    try {
      await registerUser(values);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setServerError(error.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card card border-0 shadow-lg">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h1 className="h3 fw-bold mb-1">Create Account</h1>
            <p className="text-muted">Join TaskHub to organize your work</p>
          </div>

          <form className="d-grid gap-3" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-floating">
              <input 
                className={`form-control ${errors.name ? "is-invalid" : ""}`} 
                id="name" 
                placeholder="Full Name" 
                type="text" 
                {...register("name")} 
              />
              <label htmlFor="name">Full Name</label>
              {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
            </div>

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

            <div className="row g-2">
              <div className="col-md-6">
                <div className="form-floating">
                  <input 
                    className={`form-control ${errors.password ? "is-invalid" : ""}`} 
                    id="password" 
                    placeholder="Password" 
                    type="password" 
                    {...register("password")} 
                  />
                  <label htmlFor="password">Password</label>
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input 
                    className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`} 
                    id="confirmPassword" 
                    placeholder="Confirm" 
                    type="password" 
                    {...register("confirmPassword")} 
                  />
                  <label htmlFor="confirmPassword">Confirm</label>
                </div>
              </div>
            </div>
            
            {(errors.password || errors.confirmPassword) && (
              <div className="small text-danger">
                {errors.password?.message || errors.confirmPassword?.message}
              </div>
            )}

            {serverError && <div className="alert alert-danger py-2 small d-flex align-items-center"><span className="me-2">⚠️</span> {serverError}</div>}

            <button className="btn btn-primary py-3 fw-bold shadow-sm" disabled={isSubmitting} type="submit">
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                  Creating account...
                </>
              ) : "Create Account"}
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-muted small mb-0">
              Already a member?{" "}
              <Link className="fw-bold text-decoration-none" to="/login">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
