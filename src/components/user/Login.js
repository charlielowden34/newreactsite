import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "./auth/auth";
import { useNavigate } from "react-router-dom";
import logo from "../../logo.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import AuthShell from "./AuthShell";
import { API_BASE_URL } from "../../config/api";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [seePassword, setSeePassword] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();
  const changePath = () => {
    navigate("/user/signup");
  };

  const onLogin = async (data) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      const result = await res.json();
      if (result.status === "Failed" && result.message) {
        setError("root.server", {
          type: "server",
          message: result.message,
        });
      } else if (result.status === "Success" && result.data) {
        // BasicRoute redirects once auth.user is set (back to a protected
        // route that bounced here, or Home otherwise).
        reset();
        auth.login(result.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <title>Login</title>
      <meta name="description" content="Login" />
      <meta property="og:title" content="Login | New React Site" />
      <meta property="og:image" content={logo} />
      <AuthShell
        kicker="Welcome back"
        title="Login"
        subtitle="Sign in to continue to your dashboard and explore the refreshed site."
      >
        {loading ? (
          <div className="loading-state" role="status">
            <span className="spinner" aria-hidden="true" />
            Please wait...
          </div>
        ) : (
          <form
            className="auth-form"
            onSubmit={handleSubmit(onLogin)}
            autoComplete="off"
          >
            {errors.root?.server && (
              <p className="form-error" role="alert">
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
                autoComplete="on"
                placeholder="Enter a valid email address"
                type="email"
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <small className="form-error">{errors.email.message}</small>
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
                  autoComplete="on"
                  placeholder="Enter your password"
                  minLength={8}
                  maxLength={28}
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setSeePassword((prev) => !prev)}
                  aria-label={seePassword ? "Hide password" : "Show password"}
                >
                  <FontAwesomeIcon icon={seePassword ? faEye : faEyeSlash} />
                </button>
              </div>
              {errors.password && (
                <small className="form-error">{errors.password.message}</small>
              )}
            </div>

            <button
              className="btn btn-primary btn-full"
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        )}

        <p className="auth-switch">
          Don&apos;t have an account?{" "}
          <button type="button" onClick={changePath} disabled={loading}>
            Sign up here
          </button>
        </p>
      </AuthShell>
    </>
  );
};

export default Login;
