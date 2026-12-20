// Shared client-side validation rules for the site's forms.
// Keep these aligned with the rules enforced by the API so users get
// immediate inline feedback instead of server-only rejections.

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const EMAIL_MESSAGE = "Enter a valid email address";

// Letters (any language), combining marks, spaces, apostrophes, hyphens, periods.
export const PERSON_NAME_PATTERN =
  /^[\p{L}\p{M}]+(?:[ '\-.][\p{L}\p{M}]+)*$/u;

// The legacy Contact endpoint still only accepts plain ASCII letters.
export const CONTACT_NAME_PATTERN = /^[A-Za-z]+$/;

export const CONTACT_PHONE_PATTERN = /^[0-9]{10}$/;

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

export const PERSON_NAME_MESSAGE =
  "Enter a valid name (letters, spaces, hyphens, and apostrophes only)";
export const PHONE_MESSAGE =
  "Enter a valid phone number (7–15 digits; spaces, dashes, parentheses, and + are allowed)";
export const CONTACT_PHONE_MESSAGE =
  "Enter a 10-digit phone number (digits only, no country code)";

export const isValidPhone = (value) => {
  const phone = typeof value === "string" ? value.trim() : "";
  if (!phone || phone.length > 20 || !/^\+?[0-9 ()-]+$/.test(phone)) {
    return false;
  }
  const digits = phone.replace(/[^0-9]/g, "");
  return digits.length >= 7 && digits.length <= 15;
};

export const MAX_NAME_LENGTH = 100;
export const MAX_EMAIL_LENGTH = 254;

export const NETWORK_ERROR_MESSAGE =
  "We couldn't reach the server. Check your connection and try again.";
