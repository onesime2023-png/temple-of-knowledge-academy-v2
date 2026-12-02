
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import "./register.scss";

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

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.7c3.9-3.6 6-8.8 6-14.9Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5c-1.9 1.3-4.1 2-6.8 2-5.2 0-9.7-3.5-11.3-8.3H5.8v5.2C9.2 39.6 16 44 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.7 27.8a12 12 0 0 1 0-7.6V15H5.8a20 20 0 0 0 0 18l6.9-5.2Z"
      />
      <path
        fill="#EA4335"
        d="M24 12.1c3 0 5.6 1 7.7 3.1l5.8-5.8C34 6 29.5 4 24 4 16 4 9.2 8.4 5.8 15l6.9 5.2c1.6-4.8 6.1-8.1 11.3-8.1Z"
      />
    </svg>
  );
}

function MicrosoftIcon() {
  return (
    <span className="microsoft-icon" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const name = fullName.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (name.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signupError } =
        await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: {
              full_name: name,
            },
            emailRedirectTo:
              `${window.location.origin}/auth/callback?next=/dashboard`,
          },
        });

      if (signupError) {
        setError(signupError.message);
        return;
      }

      if (data.session) {
        setSuccess(
          "Your account has been created successfully. You are now signed in."
        );
      } else {
        setSuccess(
          "Your registration has been received. Please check your email to confirm your account."
        );
      }

      setPassword("");
      setConfirmPassword("");

    } catch (err) {
      console.error("REGISTRATION_EXCEPTION:", err);
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSocialRegister(
    provider: "google" | "azure"
  ) {
    setError("");
    setSuccess("");
    setSocialLoading(provider);

    try {
      const supabase = createClient();

      const { error: oauthError } =
        await supabase.auth.signInWithOAuth({
          provider,
          options: {
            redirectTo:
              `${window.location.origin}/auth/callback?next=/dashboard`,
            ...(provider === "azure" ? { scopes: "email" } : {}),
          },
        });

      if (oauthError) {
        setError(oauthError.message);
        setSocialLoading("");
      }
    } catch {
      setError("Social registration failed. Please try again.");
      setSocialLoading("");
    }
  }

  return (
    <main className="auth-page register-page">

      {/* BLURRED CAMPUS BACKGROUND */}
      <div className="auth-background" aria-hidden="true" />
      <div className="auth-overlay" aria-hidden="true" />

      {/* GLASSMORPHISM REGISTER CARD */}
      <section className="auth-card register-card">

        {/* LOGIN / SIGN UP TABS */}
        <div className="auth-tabs">

          <Link href="/login" className="auth-tab">
            <span className="tab-icon">
              <UserIcon />
            </span>
            Login
          </Link>

          <Link
            href="/register"
            className="auth-tab active"
            aria-current="page"
          >
            <span className="tab-icon">
              <UserIcon />
              <span className="tab-plus">+</span>
            </span>
            Sign Up
          </Link>

        </div>

        {/* ACADEMY LOGO AND TITLE */}
        <div className="auth-brand">

          <img
            src="/images/branding/temple-logo-square.jpg"
            alt="Temple of Knowledge Academy"
            className="auth-logo"
          />

          <h1>Create Your Account</h1>

          <p>Join Temple of Knowledge Academy today!</p>

        </div>

        {/* REGISTRATION FORM */}
        <form
          className="auth-form register-form"
          onSubmit={handleRegister}
        >

          {/* FULL NAME */}
          <div className="auth-input-group">

            <span className="input-icon">
              <UserIcon />
            </span>

            <input
              type="text"
              placeholder="Full Name"
              aria-label="Full Name"
              autoComplete="name"
              minLength={2}
              value={fullName}
              onChange={(event) =>
                setFullName(event.target.value)
              }
              required
            />

          </div>

          {/* EMAIL ADDRESS */}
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
              onChange={(event) =>
                setEmail(event.target.value)
              }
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
              autoComplete="new-password"
              minLength={8}
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              <EyeIcon />
            </button>

          </div>

          {/* CONFIRM PASSWORD */}
          <div className="auth-input-group">

            <span className="input-icon">
              <LockIcon />
            </span>

            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              aria-label="Confirm Password"
              autoComplete="new-password"
              minLength={8}
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirmation password"
                  : "Show confirmation password"
              }
            >
              <EyeIcon />
            </button>

          </div>

          {/* ERROR AND SUCCESS MESSAGES */}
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

          {/* SIGN UP BUTTON */}
          <button
            type="submit"
            className="auth-submit register-submit"
            disabled={loading}
          >
            <span className="submit-icon">
              <UserIcon />
              <span>+</span>
            </span>

            {loading ? "Creating Account..." : "Sign Up"}
          </button>

        </form>

        {/* SOCIAL REGISTRATION */}
        <div className="auth-divider">
          <span />
          <p>or sign up with</p>
          <span />
        </div>

        <div className="social-buttons">

          <button
            type="button"
            className="social-button"
            onClick={() => handleSocialRegister("google")}
            disabled={!!socialLoading}
          >
            <GoogleIcon />
            {socialLoading === "google" ? "Loading..." : "Google"}
          </button>

          <button
            type="button"
            className="social-button"
            onClick={() => handleSocialRegister("azure")}
            disabled={!!socialLoading}
          >
            <MicrosoftIcon />
            {socialLoading === "azure" ? "Loading..." : "Microsoft"}
          </button>

        </div>

        {/* LOGIN LINK */}
        <div className="auth-footer">

          <span>Already have an account?</span>

          <Link href="/login">
            Login here <span aria-hidden="true">›</span>
          </Link>

        </div>

      </section>

    </main>
  );
}
