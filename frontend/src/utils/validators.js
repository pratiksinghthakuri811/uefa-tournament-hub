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

export const FIXTURE_STAGE_OPTIONS = [
  "Matchday 6",
  "Round of 16",
  "Quarter-Final",
  "Semi-Final",
  "Final",
];

export const FIXTURE_STATUS_OPTIONS = ["Upcoming", "Live", "Full Time"];

export const ALLOWED_AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
export const MAX_PDF_SIZE = 5 * 1024 * 1024;

export function validateAvatarFile(file) {
  if (!file) return "Profile picture is required for fan accounts";
  if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
    return "Choose a JPG, PNG, or WebP image";
  }
  if (file.size > MAX_AVATAR_SIZE) {
    return "Profile picture must be smaller than 2 MB";
  }
  return "";
}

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

export function validateRegister(
  { name, email, favoriteClub, password, confirmPassword, acceptedTerms },
  avatarFile,
) {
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

  const avatarError = validateAvatarFile(avatarFile);
  if (avatarError) {
    errors.avatar = avatarError;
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

export function validateProfile({ name, favoriteClub }) {
  const errors = {};
  if (!name?.trim() || name.trim().length < 2 || name.trim().length > 100) {
    errors.name = "Display name must be between 2 and 100 characters";
  }
  if (favoriteClub && favoriteClub.trim().length > 100) {
    errors.favoriteClub = "Favorite club must be at most 100 characters";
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

export function validateFixture({
  stage,
  matchDate,
  kickoff,
  homeClub,
  homeCode,
  awayClub,
  awayCode,
  homeScore,
  awayScore,
  status,
  venue,
}) {
  const errors = {};

  if (!FIXTURE_STAGE_OPTIONS.includes(stage)) {
    errors.stage = "Select a valid tournament stage";
  }
  if (!matchDate?.trim() || matchDate.trim().length < 3) {
    errors.matchDate = "Enter match date (e.g. Tue 04 Mar)";
  }
  if (!kickoff?.trim() || kickoff.trim().length < 3) {
    errors.kickoff = "Enter kickoff time (e.g. 21:00 CET)";
  }
  if (!homeClub?.trim() || homeClub.trim().length < 2) {
    errors.homeClub = "Enter home club name";
  }
  if (!awayClub?.trim() || awayClub.trim().length < 2) {
    errors.awayClub = "Enter away club name";
  } else if (homeClub?.trim().toLowerCase() === awayClub.trim().toLowerCase()) {
    errors.awayClub = "Away club must differ from home club";
  }
  if (!homeCode?.trim() || !SHORT_CODE_REGEX.test(homeCode.trim())) {
    errors.homeCode = "2 to 6 chars";
  }
  if (!awayCode?.trim() || !SHORT_CODE_REGEX.test(awayCode.trim())) {
    errors.awayCode = "2 to 6 chars";
  }
  if (!venue?.trim() || venue.trim().length < 2) {
    errors.venue = "Enter match venue";
  }
  if (!FIXTURE_STATUS_OPTIONS.includes(status)) {
    errors.status = "Select a valid status";
  }

  const hasHome = homeScore !== "" && homeScore !== null && homeScore !== undefined;
  const hasAway = awayScore !== "" && awayScore !== null && awayScore !== undefined;
  if (status === "Live" || status === "Full Time") {
    if (!hasHome) errors.homeScore = "Required";
    if (!hasAway) errors.awayScore = "Required";
  }
  if (hasHome && (!Number.isInteger(Number(homeScore)) || Number(homeScore) < 0 || Number(homeScore) > 30)) {
    errors.homeScore = "0–30 whole number";
  }
  if (hasAway && (!Number.isInteger(Number(awayScore)) || Number(awayScore) < 0 || Number(awayScore) > 30)) {
    errors.awayScore = "0–30 whole number";
  }

  return errors;
}

export function validatePrediction(
  { fixtureId, predictedHomeScore, predictedAwayScore, note },
  { requireFixtureId = true } = {},
) {
  const errors = {};
  if (requireFixtureId && (!fixtureId || Number(fixtureId) < 1)) {
    errors.fixtureId = "Choose a fixture to predict";
  }
  const h = Number(predictedHomeScore);
  const a = Number(predictedAwayScore);
  if (
    predictedHomeScore === "" ||
    predictedHomeScore === null ||
    !Number.isInteger(h) ||
    h < 0 ||
    h > 25
  ) {
    errors.predictedHomeScore = "0–25 whole number";
  }
  if (
    predictedAwayScore === "" ||
    predictedAwayScore === null ||
    !Number.isInteger(a) ||
    a < 0 ||
    a > 25
  ) {
    errors.predictedAwayScore = "0–25 whole number";
  }
  if (note && note.length > 280) {
    errors.note = "Keep your note within 280 characters";
  }
  return errors;
}
