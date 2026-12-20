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

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:4000";

export const Form = () => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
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

      if (!res.ok || !result || result.status !== "Success") {
        alert(
          (result && result.message) ||
            "Failed to submit details at this time. Please try again later."
        );
        return;
      }

      alert(result.message || "Thanks! Your message has been sent.");
      reset();
    } catch (err) {
      alert("Failed to submit details at this time. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form">
      {loading ? (
        <div className="loading-state" role="status">
          <span className="spinner" aria-hidden="true" />
          Please wait...
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div className="form-grid">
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

            <div className="form-field full">
              <label className="field-label" htmlFor="comments">
                Comments
              </label>
              <textarea
                id="comments"
                className="input"
                placeholder="Add additional comments or feedback"
                {...register("comments")}
              />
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
      )}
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
