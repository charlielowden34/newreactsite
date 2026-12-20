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
} from "@fortawesome/free-solid-svg-icons";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import { useEffect, useState } from "react";
import { useAuth } from "./auth/auth";
import { modal as modalConfig } from "../../motion/presets";
import { API_BASE_URL } from "../../config/api";
import { useModalA11y } from "../../hooks/useModalA11y";
import {
  EMAIL_MESSAGE,
  EMAIL_PATTERN,
  MAX_EMAIL_LENGTH,
  MAX_NAME_LENGTH,
  NETWORK_ERROR_MESSAGE,
  PERSON_NAME_MESSAGE,
  PERSON_NAME_PATTERN,
  PHONE_MESSAGE,
  isValidPhone,
} from "../../utils/validation";

const ACCOUNT_FIELDS = [
  "firstname",
  "lastname",
  "email",
  "phone",
  "gender",
  "dob",
];

const getAccountValues = (user) => {
  const rawDob = user?.dob ? new Date(user.dob) : null;
  return {
    firstname: user?.firstname || "",
    lastname: user?.lastname || "",
    email: user?.email || "",
    phone: user?.phone || "",
    gender: user?.gender || "",
    dob: rawDob && !Number.isNaN(rawDob.getTime()) ? rawDob : null,
  };
};

export const AccountChanges = ({ show, onClose, onSaved }) => {
  const { user, updateUser } = useAuth();
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: getAccountValues(user),
  });
  const [loading, setLoading] = useState(false);
  const reducedMotion = useReducedMotion();
  const springProps = useSpring({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(-30px)",
    config: modalConfig,
    immediate: reducedMotion,
  });
  const dialogRef = useModalA11y(show, onClose);

  useEffect(() => {
    if (show) {
      reset(getAccountValues(user));
      clearErrors();
    }
  }, [show, user, reset, clearErrors]);

  const onAccountChange = async (data) => {
    setLoading(true);
    clearErrors("root.server");
    try {
      const res = await fetch(`${API_BASE_URL}/user/updates`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, updates: data }),
        credentials: "include",
      });

      let result = null;
      try {
        result = await res.json();
      } catch (parseErr) {
        result = null;
      }

      if (res.ok === false || !result || result.status !== "Success") {
        if (
          result &&
          result.field &&
          ACCOUNT_FIELDS.includes(result.field) &&
          result.message
        ) {
          setError(result.field, {
            type: "server",
            message: result.message,
          });
        } else {
          setError("root.server", {
            type: "server",
            message:
              (result && result.message) ||
              "We couldn't save your changes right now. Please try again.",
          });
        }
        return;
      }

      if (result.data) {
        updateUser(result.data);
      } else {
        updateUser(data);
      }
      reset(data);
      onSaved?.(result.message || "Your details were updated.");
    } catch (err) {
      setError("root.server", {
        type: "server",
        message: NETWORK_ERROR_MESSAGE,
      });
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return createPortal(
    <div className="modal-overlay">
      <animated.div
        ref={dialogRef}
        tabIndex={-1}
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
          disabled={loading}
          aria-label="Close account changes form"
        >
          <FontAwesomeIcon icon={faTimes} />
        </button>

        <div className="modal-header">
          <h2 id="account-changes-title">Edit details</h2>
        </div>
        <p>Update your details below, then save your changes.</p>

        <form
          className="auth-form"
          onSubmit={handleSubmit(onAccountChange)}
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
            <label className="field-label" htmlFor="account-firstname">
              First Name
            </label>
            <input
              id="account-firstname"
              className="input"
              type="text"
              autoComplete="given-name"
              placeholder="Enter your first name"
              maxLength={MAX_NAME_LENGTH}
              aria-invalid={errors.firstname ? "true" : undefined}
              aria-describedby={
                errors.firstname ? "account-firstname-error" : undefined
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
              <small id="account-firstname-error" className="form-error">
                {errors.firstname.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="account-lastname">
              Last Name
            </label>
            <input
              id="account-lastname"
              className="input"
              type="text"
              autoComplete="family-name"
              placeholder="Enter your last name"
              maxLength={MAX_NAME_LENGTH}
              aria-invalid={errors.lastname ? "true" : undefined}
              aria-describedby={
                errors.lastname ? "account-lastname-error" : undefined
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
              <small id="account-lastname-error" className="form-error">
                {errors.lastname.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="account-email">
              Email
            </label>
            <input
              id="account-email"
              className="input"
              type="email"
              autoComplete="email"
              placeholder="Enter a valid email address"
              maxLength={MAX_EMAIL_LENGTH}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={
                errors.email ? "account-email-error" : undefined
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
              <small id="account-email-error" className="form-error">
                {errors.email.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="account-phone">
              Phone
            </label>
            <input
              id="account-phone"
              className="input"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Enter your phone number"
              maxLength={20}
              aria-invalid={errors.phone ? "true" : undefined}
              aria-describedby={
                errors.phone ? "account-phone-error" : undefined
              }
              {...register("phone", {
                required: "Phone number is required",
                validate: (value) => isValidPhone(value) || PHONE_MESSAGE,
              })}
            />
            {errors.phone && (
              <small id="account-phone-error" className="form-error">
                {errors.phone.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="account-gender">
              Gender
            </label>
            <div className="form-control">
              <select
                id="account-gender"
                className="input"
                autoComplete="off"
                aria-invalid={errors.gender ? "true" : undefined}
                aria-describedby={
                  errors.gender ? "account-gender-error" : undefined
                }
                {...register("gender", {
                  required: "Please select an option",
                })}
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
              <small id="account-gender-error" className="form-error">
                {errors.gender.message}
              </small>
            )}
          </div>

          <div className="form-field">
            <label className="field-label" htmlFor="account-dob">
              Date of Birth
            </label>
            <div className="form-control">
              <Controller
                name="dob"
                control={control}
                rules={{
                  required: "Date of birth is required",
                }}
                render={({ field }) => (
                  <DatePicker
                    className="input input-with-icon"
                    id="account-dob"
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
                    placeholderText="Select your date of birth"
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
              <small id="account-dob-error" className="form-error">
                {errors.dob.message}
              </small>
            )}
          </div>

          <div className="modal-actions">
            <button
              className="btn btn-primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Saving changes..." : "Save changes"}
            </button>
            <button
              className="btn btn-secondary"
              type="button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </animated.div>
    </div>,
    document.body
  );
};
