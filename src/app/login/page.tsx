"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/design-system/components/Button";
import { Input } from "@/design-system/components/Input";

import "./login.css";

const MOCK_USERS: Record<string, { password: string; redirect: string }> = {
  "admin@admin.com":  { password: "admin123",  redirect: "/admin"  },
  "member@member.com": { password: "member123", redirect: "/member" },
};

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const user = MOCK_USERS[email.toLowerCase().trim()];

      if (!user || user.password !== password) {
        setError("Incorrect email or password.");
        setLoading(false);
        return;
      }

      router.push(user.redirect);
    }, 600);
  }

  const passwordToggle = (
    <button
      type="button"
      className="rssc-login-pw-toggle"
      aria-label={showPassword ? "Hide password" : "Show password"}
      onClick={() => setShowPassword((prev) => !prev)}
    >
      {showPassword ? (
        <EyeOff size={16} strokeWidth={1.75} />
      ) : (
        <Eye size={16} strokeWidth={1.75} />
      )}
    </button>
  );

  return (
    <main className="rssc-login-root">
      <div className="rssc-login-card" role="region" aria-label="Sign in">
        <div className="rssc-login-wordmark" aria-hidden="true">
          Rise Stronger
        </div>

        <div className="rssc-login-header">
          <h1 className="rssc-login-title">Sign in</h1>
          <p className="rssc-login-subtitle">Access your training workspace</p>
        </div>

        <form className="rssc-login-form" onSubmit={handleSubmit} noValidate>
          {error ? (
            <div className="rssc-login-error" role="alert" aria-live="assertive">
              {error}
            </div>
          ) : null}

          <Input
            label="Email"
            type="email"
            inputSize="md"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            disabled={loading}
            required
          />

          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            inputSize="md"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            suffix={passwordToggle}
            disabled={loading}
            required
          />

          <div className="rssc-login-forgot">
            <button type="button" className="rssc-login-link">
              Forgot password?
            </button>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            fullWidth
            loading={loading}
          >
            Sign in
          </Button>
        </form>
      </div>
    </main>
  );
}
