const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HAS_NUMBER_REGEX = /\d/;
const SHORT_CODE_REGEX = /^[A-Za-z0-9]{2,6}$/;

export const CLUB_STATUS_OPTIONS = [
  "League Phase",
  "Round of 16",
  "Quarter-Final",
  "Semi-Final",
  "Champion",
  "Eliminated",
];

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
  confirmPassword,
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

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!acceptedTerms) {
    errors.acceptedTerms = "You must accept the Terms & Conditions to continue";
  }

  return errors;
}

export function validateClub({
  name,
  shortCode,
  country,
  stadium,
  manager,
  uclTitles,
  foundedYear,
  status,
}) {
  const errors = {};

  if (!name?.trim() || name.trim().length < 2 || name.trim().length > 100) {
    errors.name = "Club name must be between 2 and 100 characters";
  }

  if (!shortCode?.trim() || !SHORT_CODE_REGEX.test(shortCode.trim())) {
    errors.shortCode = "Short code must be 2 to 6 letters or numbers";
  }

  if (!country?.trim() || country.trim().length < 2 || country.trim().length > 80) {
    errors.country = "Country must be between 2 and 80 characters";
  }

  if (!stadium?.trim() || stadium.trim().length < 2 || stadium.trim().length > 120) {
    errors.stadium = "Stadium must be between 2 and 120 characters";
  }

  if (manager?.trim() && (manager.trim().length < 2 || manager.trim().length > 100)) {
    errors.manager = "Manager must be between 2 and 100 characters";
  }

  const titlesNum = Number(uclTitles);
  if (
    uclTitles === "" ||
    uclTitles === null ||
    !Number.isInteger(titlesNum) ||
    titlesNum < 0 ||
    titlesNum > 50
  ) {
    errors.uclTitles = "Titles must be a whole number between 0 and 50";
  }

  const yearNum = Number(foundedYear);
  if (
    foundedYear === "" ||
    foundedYear === null ||
    !Number.isInteger(yearNum) ||
    yearNum < 1850 ||
    yearNum > 2026
  ) {
    errors.foundedYear = "Founded year must be between 1850 and 2026";
  }

  if (!CLUB_STATUS_OPTIONS.includes(status)) {
    errors.status = "Select a valid tournament stage";
  }

  return errors;
}
