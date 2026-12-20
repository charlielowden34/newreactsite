import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faChevronDown,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import DatePicker from "react-datepicker";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../logo.webp";
import AuthShell from "./AuthShell";
import { API_BASE_URL } from "../../config/api";
import {
  EMAIL_MESSAGE,
  EMAIL_PATTERN,
  MAX_EMAIL_LENGTH,
  MAX_NAME_LENGTH,
  NETWORK_ERROR_MESSAGE,
  PASSWORD_MAX,
  PASSWORD_MIN,
  PERSON_NAME_MESSAGE,
  PERSON_NAME_PATTERN,
  PHONE_MESSAGE,
  isValidPhone,
} from "../../utils/validation";

const Signup = () => {
  const {
    register,
    control,
    watch,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm();
  const password = watch("password");
  const [loading, setLoading] = useState(false);
  const [seePassword, setSeePassword] = useState(false);
  const [seeRepeatPassword, setSeeRepeatPassword] = useState(false);
  const navigate = useNavigate();

  const onSignup = async (data) => {
    setLoading(true);
    clearErrors("root.server");
    try {
      const res = await fetch(`${API_BASE_URL}/user/signup`, {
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
            "We couldn't create your account right now. Please try again.",
        });
      } else if (result.status === "Failed") {
        if (result.field && result.message) {
          setError(result.field, {
            type: "server",
            message: result.message,
          });
        } else {
          setError("root.server", {
            type: "server",
            message:
              result.message ||
              "We couldn't create your account right now. Please try again.",
          });
        }
      } else if (result.status === "Success") {
        reset();
        navigate(`/user/verify?token=${result.token}`);
      } else {
        setError("root.server", {
          type: "server",
          message: "We couldn't create your account right now. Please try again.",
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
      <title>Sign up</title>
      <meta name="description" content="Create your account" />
      <meta property="og:title" content="Sign up | New React Site" />
      <meta property="og:image" content={logo} />
      <AuthShell
        kicker="Get started"
        title="Sign up"
        subtitle="Create your account to access the site and keep your details in one place."
      >
        <form
          className="auth-form"
          onSubmit={handleSubmit(onSignup)}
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
            <label className="field-label" htmlFor="firstname">
              First Name
            </label>
            <input
              id="firstname"
              className="input"
              type="text"
              autoComplete="given-name"
              placeholder="Enter your first name"
              maxLength={MAX_NAME_LENGTH}
              aria-invalid={errors.firstname ? "true" : undefined}
              aria-describedby={
                errors.firstname ? "signup-firstname-error" : undefined
              }
              {...register("firstname", {
                required: "First name is required",
                maxLength: {
                  value: MAX_NAME_LENGTH,
                  message: `First name must be ${MAX_NAME_LENGTH} characters or fewer`,
                },
                validate: (value) =>
                  PERSON_NAME_PATTERN.test(value.trim()) ||
                  PERSON_NAME_MESSAGE,
              })}
            />
            {errors.firstname && (
              <small id="signup-firstname-error" className="form-error">
                {errors.firstname.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="lastname">
              Last Name
            </label>
            <input
              id="lastname"
              className="input"
              type="text"
              autoComplete="family-name"
              placeholder="Enter your last name"
              maxLength={MAX_NAME_LENGTH}
              aria-invalid={errors.lastname ? "true" : undefined}
              aria-describedby={
                errors.lastname ? "signup-lastname-error" : undefined
              }
              {...register("lastname", {
                maxLength: {
                  value: MAX_NAME_LENGTH,
                  message: `Last name must be ${MAX_NAME_LENGTH} characters or fewer`,
                },
                validate: (value) =>
                  !value.trim() ||
                  PERSON_NAME_PATTERN.test(value.trim()) ||
                  PERSON_NAME_MESSAGE,
              })}
            />
            {errors.lastname && (
              <small id="signup-lastname-error" className="form-error">
                {errors.lastname.message}
              </small>
            )}
          </div>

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
              aria-describedby={
                errors.email ? "signup-email-error" : undefined
              }
              {...register("email", {
                required: "Email address is required",
                pattern: {
                  value: EMAIL_PATTERN,
                  message: EMAIL_MESSAGE,
                },
              })}
            />
            {errors.email && (
              <small id="signup-email-error" className="form-error">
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
                autoComplete="new-password"
                placeholder="Enter your password"
                minLength={PASSWORD_MIN}
                maxLength={PASSWORD_MAX}
                aria-invalid={errors.password ? "true" : undefined}
                aria-describedby={`signup-password-hint${
                  errors.password ? " signup-password-error" : ""
                }`}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: PASSWORD_MIN,
                    message: `Password must be at least ${PASSWORD_MIN} characters`,
                  },
                  maxLength: {
                    value: PASSWORD_MAX,
                    message: `Password must be ${PASSWORD_MAX} characters or fewer`,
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
            <small id="signup-password-hint" className="field-hint">
              Use {PASSWORD_MIN}–{PASSWORD_MAX} characters.
            </small>
            {errors.password && (
              <small id="signup-password-error" className="form-error">
                {errors.password.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="repeat_password">
              Repeat password
            </label>
            <div className="form-control">
              <input
                id="repeat_password"
                className="input input-with-icon"
                type={seeRepeatPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Enter your password"
                maxLength={PASSWORD_MAX}
                aria-invalid={errors.repeat_password ? "true" : undefined}
                aria-describedby={
                  errors.repeat_password
                    ? "signup-repeat-password-error"
                    : undefined
                }
                {...register("repeat_password", {
                  required: "Please repeat your password",
                  validate: (value) =>
                    value === password || "Password doesn't match",
                })}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setSeeRepeatPassword((prev) => !prev)}
                aria-label={
                  seeRepeatPassword ? "Hide password" : "Show password"
                }
                aria-pressed={seeRepeatPassword}
              >
                <FontAwesomeIcon
                  icon={seeRepeatPassword ? faEye : faEyeSlash}
                />
              </button>
            </div>
            {errors.repeat_password && (
              <small id="signup-repeat-password-error" className="form-error">
                {errors.repeat_password.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="tel">
              Phone
            </label>
            <input
              id="tel"
              className="input"
              autoComplete="tel"
              placeholder="Enter your phone number"
              type="tel"
              inputMode="tel"
              maxLength={20}
              aria-invalid={errors.phone ? "true" : undefined}
              aria-describedby={errors.phone ? "signup-phone-error" : undefined}
              {...register("phone", {
                required: "Phone number is required",
                validate: (value) => isValidPhone(value) || PHONE_MESSAGE,
              })}
            />
            {errors.phone && (
              <small id="signup-phone-error" className="form-error">
                {errors.phone.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="gender">
              Gender
            </label>
            <div className="form-control">
              <select
                id="gender"
                className="input"
                autoComplete="off"
                aria-invalid={errors.gender ? "true" : undefined}
                aria-describedby={
                  errors.gender ? "signup-gender-error" : undefined
                }
                {...register("gender", {
                  required: "Please select an option",
                })}
                defaultValue=""
              >
                <option value="" disabled hidden>
                  Select your gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <FontAwesomeIcon
                icon={faChevronDown}
                className="form-control-icon"
              />
            </div>
            {errors.gender && (
              <small id="signup-gender-error" className="form-error">
                {errors.gender.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="dob">
              Date of Birth
            </label>
            <div className="form-control">
              <Controller
                name="dob"
                control={control}
                defaultValue={null}
                rules={{
                  required: "Date of birth is required",
                }}
                render={({ field }) => (
                  <DatePicker
                    className="input input-with-icon"
                    id="dob"
                    autoComplete="bday"
                    wrapperClassName="datepicker-wrapper"
                    showIcon
                    icon={
                      <FontAwesomeIcon
                        icon={faCalendar}
                        className="datepicker-icon"
                      />
                    }
                    toggleCalendarOnIconClick
                    placeholderText="Select your date of Birth"
                    selected={field.value}
                    onChange={(date) => field.onChange(date)}
                    dateFormat="yyyy-MM-dd"
                    maxDate={new Date()}
                    showTimeSelect={false}
                    showMonthDropdown
                    showYearDropdown
                    scrollableYearDropdown
                    yearDropdownItemNumber={18}
                    dropdownMode="scroll"
                  />
                )}
              />
            </div>
            {errors.dob && (
              <small id="signup-dob-error" className="form-error">
                {errors.dob.message}
              </small>
            )}
          </div>

          <button
            className="btn btn-primary btn-full"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing up..." : "Sign up"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/user/login">Log in here</Link>
        </p>
      </AuthShell>
    </>
  );
};

export default Signup;
