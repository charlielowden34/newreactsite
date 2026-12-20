import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "./auth/auth";
import { Link, useLocation } from "react-router-dom";
import logo from "../../logo.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import AuthShell from "./AuthShell";
import { API_BASE_URL } from "../../config/api";
import {
  EMAIL_MESSAGE,
  EMAIL_PATTERN,
  MAX_EMAIL_LENGTH,
  NETWORK_ERROR_MESSAGE,
  PASSWORD_MAX,
  PASSWORD_MIN,
} from "../../utils/validation";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [seePassword, setSeePassword] = useState(false);
  const auth = useAuth();
  const location = useLocation();
  const notice = location.state?.notice;

  const onLogin = async (data) => {
    setLoading(true);
    clearErrors("root.server");
    try {
      const res = await fetch(`${API_BASE_URL}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      let result = null;
      try {
        result = await res.json();
      } catch (parseErr) {
        result = null;
      }

      if (res.ok === false || !result) {
        setError("root.server", {
          type: "server",
          message:
            (result && result.message) ||
            "We couldn't sign you in right now. Please try again.",
        });
      } else if (result.status === "Failed") {
        setError("root.server", {
          type: "server",
          message: result.message || "Invalid email or password.",
        });
      } else if (result.status === "Success" && result.data) {
        // BasicRoute redirects once auth.user is set (back to a protected
        // route that bounced here, or Home otherwise).
        reset();
        auth.login(result.data);
      } else {
        setError("root.server", {
          type: "server",
          message: "We couldn't sign you in right now. Please try again.",
        });
      }
    } catch (err) {
      setError("root.server", {
        type: "server",
        message: NETWORK_ERROR_MESSAGE,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <title>Log in</title>
      <meta name="description" content="Log in to your account" />
      <meta property="og:title" content="Log in | New React Site" />
      <meta property="og:image" content={logo} />
      <AuthShell
        kicker="Welcome back"
        title="Log in"
        subtitle="Sign in to continue to your dashboard and explore the refreshed site."
      >
        {notice && (
          <p className="form-status is-success" role="status">
            {notice}
          </p>
        )}

        <form
          className="auth-form"
          onSubmit={handleSubmit(onLogin)}
          autoComplete="on"
          noValidate
          aria-busy={loading}
        >
          {errors.root?.server && (
            <p className="form-status is-error" role="alert">
              {errors.root.server.message}
            </p>
          )}

          <div className="form-field">
            <label className="field-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="input"
              autoComplete="email"
              placeholder="Enter a valid email address"
              type="email"
              maxLength={MAX_EMAIL_LENGTH}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              {...register("email", {
                required: "Email address is required",
                pattern: {
                  value: EMAIL_PATTERN,
                  message: EMAIL_MESSAGE,
                },
              })}
            />
            {errors.email && (
              <small id="login-email-error" className="form-error">
                {errors.email.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="password">
              Password
            </label>
            <div className="form-control">
              <input
                id="password"
                className="input input-with-icon"
                type={seePassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                minLength={PASSWORD_MIN}
                maxLength={PASSWORD_MAX}
                aria-invalid={errors.password ? "true" : undefined}
                aria-describedby={
                  errors.password ? "login-password-error" : undefined
                }
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: PASSWORD_MIN,
                    message: `Password must be at least ${PASSWORD_MIN} characters`,
                  },
                })}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setSeePassword((prev) => !prev)}
                aria-label={seePassword ? "Hide password" : "Show password"}
                aria-pressed={seePassword}
              >
                <FontAwesomeIcon icon={seePassword ? faEye : faEyeSlash} />
              </button>
            </div>
            {errors.password && (
              <small id="login-password-error" className="form-error">
                {errors.password.message}
              </small>
            )}
          </div>

          <button
            className="btn btn-primary btn-full"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account?{" "}
          <Link
            to="/user/signup"
            onClick={(event) => {
              if (loading) event.preventDefault();
            }}
            aria-disabled={loading || undefined}
          >
            Sign up here
          </Link>
        </p>
      </AuthShell>
    </>
  );
};

export default Login;
