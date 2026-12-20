import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import AuthShell from "./AuthShell";
import { API_BASE_URL } from "../../config/api";

const VerifyOtp = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [maskedEmail, setMaskedEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const timerRef = useRef(null);

  // fetch pending signup info (masked email + real expiry) on mount / refresh
  useEffect(() => {
    if (!token) {
      setError("Missing verification link.");
      setLoading(false);
      return;
    }

    fetch(`${API_BASE_URL}/user/signup/verify-info?token=${token}`)
      .then((res) => res.json())
      .then((result) => {
        if (result.status === "Success") {
          setMaskedEmail(result.email);
          startCountdown(new Date(result.expiresAt));
        } else {
          setError(result.message);
        }
      })
      .catch(() => setError("Something went wrong loading this page."))
      .finally(() => setLoading(false));

    return () => clearInterval(timerRef.current);
  }, [token]);

  // Tick the resend cooldown down once per second; cleanup runs on unmount/change.
  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const id = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(id);
  }, [resendCooldown]);

  const startCountdown = (expiresAt) => {
    clearInterval(timerRef.current);
    const tick = () => {
      const diff = Math.max(
        0,
        Math.floor((expiresAt.getTime() - Date.now()) / 1000)
      );
      setSecondsLeft(diff);
      if (diff === 0) clearInterval(timerRef.current);
    };
    tick();
    timerRef.current = setInterval(tick, 1000);
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const onVerify = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE_URL}/user/signup/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, otp }),
        credentials: "include",
      });
      const result = await res.json();
      if (result.status === "Success") {
        navigate("/user/login");
      } else {
        setError(result.message);
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const onResend = async () => {
    if (resendCooldown > 0) return;
    setError("");
    try {
      const res = await fetch(`${API_BASE_URL}/user/signup/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
        credentials: "include",
      });
      const result = await res.json();
      if (result.status === "Success") {
        startCountdown(new Date(result.expiresAt));
        setResendCooldown(30); // basic client-side throttle so they can't spam the button
      } else {
        setError(result.message);
      }
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return (
      <AuthShell
        kicker="One more step"
        title="Verify your email"
        subtitle="Checking your verification link..."
      >
        <div className="loading-state" role="status">
          <span className="spinner" aria-hidden="true" />
          Loading...
        </div>
      </AuthShell>
    );
  }

  const expired = secondsLeft === 0;

  return (
    <AuthShell
      kicker="One more step"
      title="Verify your email"
      subtitle="Enter the 6-digit code we sent to confirm your account."
    >
      {maskedEmail && !expired && (
        <>
          <div className="auth-timer">
            <span>
              Code sent to <strong>{maskedEmail}</strong>
            </span>
            <span>
              Expires in <strong>{formatTime(secondsLeft)}</strong>
            </span>
          </div>

          <form className="auth-form" onSubmit={onVerify}>
            <div className="form-field">
              <label className="field-label" htmlFor="otp">
                Verification code
              </label>
              <input
                id="otp"
                className="input auth-code-input"
                maxLength={6}
                inputMode="numeric"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                autoFocus
              />
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || otp.length !== 6}
              className="btn btn-primary btn-full"
            >
              {submitting ? "Verifying..." : "Verify"}
            </button>

            <button
              type="button"
              onClick={onResend}
              disabled={resendCooldown > 0}
              className="btn btn-secondary btn-full"
            >
              {resendCooldown > 0
                ? `Resend code (${resendCooldown}s)`
                : "Resend code"}
            </button>
          </form>
        </>
      )}

      {(expired || (error && !maskedEmail)) && (
        <div className="auth-form">
          <p className="form-error" role="alert">
            {expired ? "This code has expired." : error}
          </p>
          {expired && (
            <button
              type="button"
              onClick={onResend}
              className="btn btn-primary btn-full"
            >
              Send a new code
            </button>
          )}
        </div>
      )}

      <Link to="/user/signup" className="auth-back-link">
        ← Back to signup
      </Link>
    </AuthShell>
  );
};

export default VerifyOtp;
