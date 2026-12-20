import { createPortal } from "react-dom";
import {
  useSpring,
  animated,
  useReducedMotion,
} from "@react-spring/web";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTimes,
  faCalendar,
  faChevronDown,
  faPen,
} from "@fortawesome/free-solid-svg-icons";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import { useEffect, useState } from "react";
import { useAuth } from "./auth/auth";
import { modal as modalConfig } from "../../motion/presets";
import { API_BASE_URL } from "../../config/api";

export const AccountChanges = ({ show, onClose }) => {
  const { user } = useAuth();
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      phone: user.phone,
      gender: user.gender,
      dob: user.dob,
    },
  });
  const [isDisabled, setIsDisabled] = useState({});
  useEffect(() => {
    if (show) {
      setIsDisabled({
        firstname: false,
        lastname: false,
        email: false,
        phone: false,
        gender: false,
        dob: false,
      });
    }
  }, [show]);

  const toggleField = (field) => {
    setIsDisabled((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const [loading, setLoading] = useState(false);
  const reducedMotion = useReducedMotion();
  const springProps = useSpring({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(-30px)",
    config: modalConfig,
    immediate: reducedMotion,
  });

  if (!show) return null;

  const onAccountChange = async (updates) => {
    const filtered = Object.fromEntries(
      Object.entries(updates).filter(([, v]) => v !== "")
    );
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/user/updates`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, updates: filtered }),
        credentials: "include",
      });
      const result = await res.json();
      if (result.status === "Success") {
        reset();
        onClose?.();
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const anyEnabled = Object.values(isDisabled).some(Boolean);

  return createPortal(
    <div className="modal-overlay">
      <animated.div
        className="modal-content modal"
        style={springProps}
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-changes-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close account changes form"
        >
          <FontAwesomeIcon icon={faTimes} />
        </button>

        <div className="modal-header">
          <h2 id="account-changes-title">Account changes request</h2>
        </div>
        <p>Select the field you want to update, then submit your changes.</p>

        {loading ? (
          <div className="loading-state" role="status">
            <span className="spinner" aria-hidden="true" />
            Please wait...
          </div>
        ) : (
          <form
            className="auth-form"
            onSubmit={handleSubmit(onAccountChange)}
            autoComplete="off"
          >
            <div className="form-field">
              <label className="field-label" htmlFor="firstname">
                First Name
              </label>
              <div className="form-control">
                <input
                  id="firstname"
                  className={
                    "input" + (!isDisabled.firstname ? " input-with-icon" : "")
                  }
                  type="text"
                  disabled={!isDisabled.firstname}
                  autoComplete="on"
                  placeholder="Enter your first name"
                  {...register("firstname", {
                    pattern: {
                      value: /^[A-Za-z]+$/i,
                      message: "Only alphabets are allowed",
                    },
                  })}
                />
                {!isDisabled.firstname ? (
                  <FontAwesomeIcon
                    icon={faPen}
                    className="form-control-icon clickable"
                    onClick={() => toggleField("firstname")}
                  />
                ) : null}
                {errors.firstname && (
                  <small className="form-error">
                    {errors.firstname.message}
                  </small>
                )}
              </div>
            </div>

            <div className="form-field">
              <label className="field-label" htmlFor="lastname">
                Last Name
              </label>
              <div className="form-control">
                <input
                  id="lastname"
                  className={
                    "input" + (!isDisabled.lastname ? " input-with-icon" : "")
                  }
                  type="text"
                  disabled={!isDisabled.lastname}
                  autoComplete="on"
                  placeholder="Enter your last name"
                  {...register("lastname", {
                    pattern: {
                      value: /^[A-Za-z]+$/i,
                      message: "Only alphabets are allowed",
                    },
                  })}
                />
                {!isDisabled.lastname ? (
                  <FontAwesomeIcon
                    icon={faPen}
                    className="form-control-icon clickable"
                    onClick={() => toggleField("lastname")}
                  />
                ) : null}
                {errors.lastname && (
                  <small className="form-error">
                    {errors.lastname.message}
                  </small>
                )}
              </div>
            </div>

            <div className="form-field">
              <label className="field-label" htmlFor="email">
                Email
              </label>
              <div className="form-control">
                <input
                  id="email"
                  className={
                    "input" + (!isDisabled.email ? " input-with-icon" : "")
                  }
                  autoComplete="on"
                  placeholder="Enter a valid email address"
                  type="email"
                  disabled={!isDisabled.email}
                  {...register("email", {
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                      message: "Enter a valid email address",
                    },
                  })}
                />
                {!isDisabled.email ? (
                  <FontAwesomeIcon
                    icon={faPen}
                    className="form-control-icon clickable"
                    onClick={() => toggleField("email")}
                  />
                ) : null}
                {errors.email && (
                  <small className="form-error">{errors.email.message}</small>
                )}
              </div>
            </div>

            <div className="form-field">
              <label className="field-label" htmlFor="tel">
                Phone
              </label>
              <div className="form-control">
                <input
                  id="tel"
                  className={
                    "input" + (!isDisabled.phone ? " input-with-icon" : "")
                  }
                  autoComplete="on"
                  placeholder="Enter your phone number"
                  type="tel"
                  disabled={!isDisabled.phone}
                  inputMode="numeric"
                  maxLength={10}
                  {...register("phone", {
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Phone number must be 10 digits only",
                    },
                  })}
                />
                {!isDisabled.phone ? (
                  <FontAwesomeIcon
                    icon={faPen}
                    className="form-control-icon clickable"
                    onClick={() => toggleField("phone")}
                  />
                ) : null}
                {errors.phone && (
                  <small className="form-error">{errors.phone.message}</small>
                )}
              </div>
            </div>

            <div className="form-field">
              <label className="field-label" htmlFor="gender">
                Gender
              </label>
              <div className="form-control">
                <select
                  id="gender"
                  className="input"
                  disabled={!isDisabled.gender}
                  {...register("gender", {
                    message: "Please select an option",
                  })}
                  defaultValue=""
                >
                  {!isDisabled.gender ? (
                    <option value="" disabled hidden>
                      {user.gender}
                    </option>
                  ) : (
                    <option value="" disabled hidden>
                      Select your gender
                    </option>
                  )}
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
                {!isDisabled.gender ? (
                  <FontAwesomeIcon
                    icon={faPen}
                    className="form-control-icon clickable"
                    onClick={() => toggleField("gender")}
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="form-control-icon"
                  />
                )}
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
                  render={({ field }) => (
                    <DatePicker
                      className="input input-with-icon"
                      id="dob"
                      disabled={!isDisabled.dob}
                      wrapperClassName="datepicker-wrapper"
                      showIcon={isDisabled.dob}
                      icon={
                        isDisabled.dob ? (
                          <FontAwesomeIcon
                            icon={faCalendar}
                            className="datepicker-icon"
                          />
                        ) : undefined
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
                {!isDisabled.dob ? (
                  <FontAwesomeIcon
                    icon={faPen}
                    className="form-control-icon clickable"
                    onClick={() => toggleField("dob")}
                  />
                ) : null}
                {errors.dob && (
                  <small className="form-error">{errors.dob.message}</small>
                )}
              </div>
            </div>

            {anyEnabled && (
              <button
                className="btn btn-primary btn-full"
                type="submit"
                disabled={loading}
              >
                {loading ? "Submitting changes" : "Submit changes"}
              </button>
            )}
          </form>
        )}
      </animated.div>
    </div>,
    document.body
  );
};
