const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HAS_NUMBER_REGEX = /\d/;

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email address is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!password) {
    errors.password = "Password is required";
  }

  return errors;
}

export function validateRegister({
  name,
  email,
  favoriteClub,
  password,
  acceptedTerms,
}) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Display name must be at least 2 characters";
  } else if (name.trim().length > 100) {
    errors.name = "Display name must be at most 100 characters";
  }

  if (!email.trim()) {
    errors.email = "Email address is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!favoriteClub) {
    errors.favoriteClub = "Please select your favorite UCL club";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  } else if (!HAS_NUMBER_REGEX.test(password)) {
    errors.password = "Password must include at least one number";
  }

  if (!acceptedTerms) {
    errors.acceptedTerms = "You must accept the Terms & Conditions to continue";
  }

  return errors;
}
