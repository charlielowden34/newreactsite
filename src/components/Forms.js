import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useForm, Controller } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import logo from "../logo.webp";
import Reveal from "../motion/Reveal";
import { API_BASE_URL } from "../config/api";
import {
  CONTACT_NAME_PATTERN,
  CONTACT_PHONE_MESSAGE,
  CONTACT_PHONE_PATTERN,
  EMAIL_MESSAGE,
  EMAIL_PATTERN,
  MAX_EMAIL_LENGTH,
  MAX_NAME_LENGTH,
} from "../utils/validation";

const CONTACT_NAME_MESSAGE = "Only letters are allowed";

export const Form = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const onSubmit = async (data) => {
    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      let result = null;
      try {
        result = await res.json();
      } catch (parseErr) {
        result = null;
      }

      if (res.ok === false || !result || result.status !== "Success") {
        setStatus({
          type: "error",
          message:
            (result && result.message) ||
            "Failed to submit details at this time. Please try again later.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: result.message || "Thanks! Your message has been sent.",
      });
      reset();
    } catch (err) {
      setStatus({
        type: "error",
        message:
          "Failed to submit details at this time. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form">
      <form
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="on"
        noValidate
        aria-busy={loading}
      >
        {status.message && (
          <p
            className={`form-status is-${status.type}`}
            role={status.type === "error" ? "alert" : "status"}
          >
            {status.message}
          </p>
        )}

        <div className="form-grid">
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
                errors.firstname ? "contact-firstname-error" : undefined
              }
              {...register("firstname", {
                required: "First name is required",
                validate: (value) =>
                  CONTACT_NAME_PATTERN.test(value.trim()) ||
                  CONTACT_NAME_MESSAGE,
              })}
            />
            {errors.firstname && (
              <small id="contact-firstname-error" className="form-error">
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
                errors.lastname ? "contact-lastname-error" : undefined
              }
              {...register("lastname", {
                validate: (value) =>
                  !value.trim() ||
                  CONTACT_NAME_PATTERN.test(value.trim()) ||
                  CONTACT_NAME_MESSAGE,
              })}
            />
            {errors.lastname && (
              <small id="contact-lastname-error" className="form-error">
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
                errors.email ? "contact-email-error" : undefined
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
              <small id="contact-email-error" className="form-error">
                {errors.email.message}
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
              inputMode="numeric"
              maxLength={10}
              aria-invalid={errors.phone ? "true" : undefined}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: CONTACT_PHONE_PATTERN,
                  message: CONTACT_PHONE_MESSAGE,
                },
              })}
            />
            {errors.phone && (
              <small id="contact-phone-error" className="form-error">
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
                  errors.gender ? "contact-gender-error" : undefined
                }
                {...register("gender", {
                  required: "Gender is required",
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
              <small id="contact-gender-error" className="form-error">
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
              <small id="contact-dob-error" className="form-error">
                {errors.dob.message}
              </small>
            )}
          </div>

          <div className="form-field full">
            <label className="field-label" htmlFor="comments">
              Comments
            </label>
            <textarea
              id="comments"
              className="input"
              placeholder="Add additional comments or feedback"
              maxLength={2000}
              {...register("comments", {
                maxLength: {
                  value: 2000,
                  message: "Comments must be 2000 characters or fewer",
                },
              })}
            />
            {errors.comments && (
              <small id="contact-comments-error" className="form-error">
                {errors.comments.message}
              </small>
            )}
          </div>

          <div className="form-actions">
            <button
              className="btn btn-primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

const ContactForm = () => {
  return (
    <>
      <title>Contact Us</title>
      <meta name="description" content="Contact Us" />
      <meta property="og:title" content="Contact Us | My New React App" />
      <meta property="og:image" content={logo} />
      <main id="main">
        <div className="contact-page-section">
          <section className="page-hero">
            <div className="container">
              <Reveal className="page-hero-inner center" y={14}>
                <span className="section-kicker">Contact us</span>
                <h1>
                  Let&apos;s start a <span className="accent">conversation.</span>
                </h1>
                <p>
                  Tell us a little about what you have in mind. Share a few
                  details and we&apos;ll follow up with a clear next step.
                </p>
              </Reveal>
            </div>
          </section>

          <div className="container">
            <Reveal className="contact-page-card" y={16}>
              <Form />
            </Reveal>
          </div>
        </div>
      </main>
    </>
  );
};

export default ContactForm;
