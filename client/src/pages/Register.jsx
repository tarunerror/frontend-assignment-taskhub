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
          <p className="eyebrow">Get started</p>
          <h1 className="h3 fw-bold mb-3">Create your account</h1>
          <p className="text-muted mb-4">You can manage profile and tasks after signup.</p>

          <form className="d-grid gap-3" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="form-label">Name</label>
              <input className="form-control" placeholder="Your full name" type="text" {...register("name")} />
              {errors.name && <p className="text-danger small mt-1 mb-0">{errors.name.message}</p>}
            </div>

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

            <div>
              <label className="form-label">Confirm Password</label>
              <input
                className="form-control"
                placeholder="********"
                type="password"
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="text-danger small mt-1 mb-0">{errors.confirmPassword.message}</p>
              )}
            </div>

            {serverError && <p className="alert alert-danger py-2 mb-0">{serverError}</p>}

            <button className="btn btn-primary py-2 fw-semibold" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-4 mb-0 text-muted">
            Already have an account?{" "}
            <Link className="fw-semibold" to="/login">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
