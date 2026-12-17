/**
 * Pure validation function: takes form values, returns an object of
 * { fieldName: errorMessage }. Kept separate from the component so the
 * rules are easy to read, reuse and unit test.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const GOAL_MAX_LENGTH = 300;

function todayIso() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export const initialEnrolmentValues = {
  fullName: '',
  email: '',
  studyMode: '',
  startDate: '',
  weeklyHours: '',
  goal: '',
  agree: false,
};

export function validateEnrolment(values) {
  const errors = {};

  const name = values.fullName.trim();
  if (!name) errors.fullName = 'Enter your full name.';
  else if (name.length < 2) errors.fullName = 'Your name must be at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.';

  if (!values.studyMode) errors.studyMode = 'Choose how you want to study.';

  if (!values.startDate) errors.startDate = 'Choose a start date.';
  else if (values.startDate < todayIso()) errors.startDate = 'The start date cannot be in the past.';

  const hours = Number(values.weeklyHours);
  if (values.weeklyHours === '') errors.weeklyHours = 'Enter how many hours a week you can study.';
  else if (!Number.isInteger(hours) || hours < 1 || hours > 40)
    errors.weeklyHours = 'Enter a whole number of hours between 1 and 40.';

  if (values.goal.length > GOAL_MAX_LENGTH) errors.goal = `Keep your goal under ${GOAL_MAX_LENGTH} characters.`;

  if (!values.agree) errors.agree = 'You must agree to the learner terms to enrol.';

  return errors;
}

export { todayIso };
