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
import { useNavigate } from "react-router-dom";
import logo from "../../logo.webp";
import AuthShell from "./AuthShell";
import { API_BASE_URL } from "../../config/api";

const Signup = () => {
  const {
    register,
    control,
    watch,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm();
  const password = watch("password");
  const [loading, setLoading] = useState(false);
  const [seePassword, setSeePassword] = useState(false);
  const [seeRepeatPassword, setSeeRepeatPassword] = useState(false);
  const navigate = useNavigate();
  const changePath = () => {
    navigate("/user/login");
  };

  const onSignup = async (data) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/user/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      const result = await res.json();
      if (result.status === "Failed" && result.field && result.message) {
        setError(result.field, {
          type: "server",
          message: result.message,
        });
      } else if (result.status === "Success") {
        reset();
        navigate(`/user/verify?token=${result.token}`);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <title>Signup</title>
      <meta name="description" content="Signup" />
      <meta property="og:title" content="Signup | New React Site" />
      <meta property="og:image" content={logo} />
      <AuthShell
        kicker="Get started"
        title="Signup"
        subtitle="Create your account to access the site and keep your details in one place."
      >
        {loading ? (
          <div className="loading-state" role="status">
            <span className="spinner" aria-hidden="true" />
            Please wait...
          </div>
        ) : (
          <form
            className="auth-form"
            onSubmit={handleSubmit(onSignup)}
            autoComplete="off"
          >
            <div className="form-field">
              <label className="field-label" htmlFor="firstname">
                First Name
              </label>
              <input
                id="firstname"
                className="input"
                type="text"
                autoComplete="on"
                placeholder="Enter your first name"
                {...register("firstname", {
                  required: "First name is required",
                  pattern: {
                    value: /^[A-Za-z]+$/i,
                    message: "Only alphabets are allowed",
                  },
                })}
              />
              {errors.firstname && (
                <small className="form-error">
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
                autoComplete="on"
                placeholder="Enter your last name"
                {...register("lastname", {
                  pattern: {
                    value: /^[A-Za-z]+$/i,
                    message: "Only alphabets are allowed",
                  },
                })}
              />
              {errors.lastname && (
                <small className="form-error">{errors.lastname.message}</small>
              )}
            </div>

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

            <div className="form-field">
              <label className="field-label" htmlFor="repeat_password">
                Repeat password
              </label>
              <div className="form-control">
                <input
                  id="repeat_password"
                  className="input input-with-icon"
                  type={seeRepeatPassword ? "text" : "password"}
                  autoComplete="on"
                  placeholder="Enter your password"
                  {...register("repeat_password", {
                    required: "Password is required",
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
                >
                  <FontAwesomeIcon
                    icon={seeRepeatPassword ? faEye : faEyeSlash}
                  />
                </button>
              </div>
              {errors.repeat_password && (
                <small className="form-error">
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
                autoComplete="on"
                placeholder="Enter your phone number"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Phone number must be 10 digits only",
                  },
                })}
              />
              {errors.phone && (
                <small className="form-error">{errors.phone.message}</small>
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
                  {...register("gender", {
                    required: "Gender is required",
                    message: "Please select an option",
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
                <small className="form-error">{errors.gender.message}</small>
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
                    message: "Please select date of birth",
                  }}
                  render={({ field }) => (
                    <DatePicker
                      className="input input-with-icon"
                      id="dob"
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
                <small className="form-error">{errors.dob.message}</small>
              )}
            </div>

            <button
              className="btn btn-primary btn-full"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing Up" : "Sign Up"}
            </button>
          </form>
        )}

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={changePath} disabled={loading}>
            Login here
          </button>
        </p>
      </AuthShell>
    </>
  );
};

export default Signup;
