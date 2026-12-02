
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import "./login.scss";

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14v3" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { data: loginData, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      if (loginError || !loginData.user) {
        setError(
          "Connexion impossible. Vérifiez votre adresse e-mail et votre mot de passe."
        );
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", loginData.user.id)
        .maybeSingle();

      if (profileError || !profile?.role) {
        setError(
          "Connexion réussie, mais votre profil ou votre rôle est introuvable. Contactez l'administration."
        );
        return;
      }

      const destinations: Record<string, string> = {
        admin: "/admin",
        teacher: "/teacher",
        learner: "/learner",
        student: "/learner",
        parent: "/parent",
        finance: "/finance",
        pedagogy: "/pedagogy",
      };

      const destination = destinations[profile.role];

      if (!destination) {
        setError(
          "Votre rôle ne possède pas encore d'espace de connexion configuré."
        );
        return;
      }

      setSuccess("Connexion réussie. Redirection en cours...");

      router.replace(destination);
      router.refresh();

    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page login-page">

      {/* CAMPUS BACKGROUND */}
      <div className="auth-background" aria-hidden="true" />
      <div className="auth-overlay" aria-hidden="true" />

      {/* CENTERED GLASSMORPHISM CARD */}
      <section className="auth-card login-card">

        {/* LOGIN / SIGN UP NAVIGATION */}
        <div className="auth-tabs">

          <Link href="/login" className="auth-tab active">
            <span className="tab-icon">
              <UserIcon />
            </span>
            Login
          </Link>

          <Link href="/register" className="auth-tab">
            <span className="tab-icon">
              <UserIcon />
              <span className="tab-plus">+</span>
            </span>
            Sign Up
          </Link>

        </div>

        {/* ACADEMY BRANDING */}
        <div className="auth-brand">

          <img
            src="/images/branding/temple-logo-square.jpg"
            alt="Temple of Knowledge Academy"
            className="auth-logo"
          />

          <h1>Welcome Back</h1>

          <p>Welcome back, please sign in</p>

        </div>

        {/* LOGIN FORM */}
        <form className="auth-form login-form" onSubmit={handleLogin}>

          {/* EMAIL */}
          <div className="auth-input-group">

            <span className="input-icon">
              <MailIcon />
            </span>

            <input
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          {/* PASSWORD */}
          <div className="auth-input-group">

            <span className="input-icon">
              <LockIcon />
            </span>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              aria-label="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              <EyeIcon />
            </button>

          </div>

          {/* REMEMBER ME / FORGOT PASSWORD */}
          <div className="login-options">

            <label className="remember-option">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <Link href="/forgot-password">
              Forgot password?
            </Link>

          </div>

          {/* FEEDBACK */}
          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="auth-success" role="status">
              {success}
            </div>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="auth-submit login-submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>

        </form>

        {/* SIGN UP REDIRECT */}
        <div className="auth-footer">

          <span>Don&apos;t have an account?</span>

          <Link href="/register">
            Sign Up here <span aria-hidden="true">›</span>
          </Link>

        </div>

      </section>

    </main>
  );
}
