import { useRef, useState } from 'react';
import { FieldSet, FormField } from '../../components/ui/FormField';
import { Button } from '../../components/ui/Button';
import { GOAL_MAX_LENGTH, initialEnrolmentValues, todayIso, validateEnrolment } from './validateEnrolment';

const STUDY_MODES = [
  { value: 'self-paced', label: 'Self-paced', hint: 'Study whenever suits you' },
  { value: 'weekly', label: 'Weekly cohort', hint: 'Follow a schedule with other learners' },
];

const FIELD_ORDER = ['fullName', 'email', 'studyMode', 'startDate', 'weeklyHours', 'goal', 'agree'];

/**
 * Controlled form. Errors appear after a field is first left (on blur) and
 * update live after that, so users are not told off while still typing.
 * On submit, an error summary is shown and focus moves to it.
 */
export function EnrolmentForm({ onSubmit, isSubmitting, submitError }) {
  const [values, setValues] = useState(initialEnrolmentValues);
  const [touched, setTouched] = useState({});
  const [showSummary, setShowSummary] = useState(false);
  const summaryRef = useRef(null);

  const errors = validateEnrolment(values);
  const visibleErrors = Object.fromEntries(Object.entries(errors).filter(([key]) => touched[key]));

  function update(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    update(name, type === 'checkbox' ? checked : value);
    if (type === 'radio' || type === 'checkbox') setTouched((t) => ({ ...t, [name]: true }));
  }

  function handleBlur(event) {
    setTouched((t) => ({ ...t, [event.target.name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));

    if (Object.keys(errors).length > 0) {
      setShowSummary(true);
      // Wait for the summary to render, then move focus to it.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setShowSummary(false);
    onSubmit({
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      weeklyHours: Number(values.weeklyHours),
    });
  }

  const errorList = FIELD_ORDER.filter((f) => errors[f]);

  return (
    <form className="form" noValidate onSubmit={handleSubmit}>
      {showSummary && errorList.length > 0 && (
        <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert">
          <h2 className="h4">
            Please fix {errorList.length === 1 ? 'this problem' : `these ${errorList.length} problems`}
          </h2>
          <ul>
            {errorList.map((field) => (
              <li key={field}>{errors[field]}</li>
            ))}
          </ul>
        </div>
      )}

      {submitError && (
        <div className="error-summary" role="alert">
          <p>{submitError}</p>
        </div>
      )}

      <div className="form__row">
        <FormField label="Full name" error={visibleErrors.fullName} required>
          <input
            className="input"
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>
        <FormField
          label="Email"
          error={visibleErrors.email}
          required
          hint="We'll send your enrolment confirmation here."
        >
          <input
            className="input"
            type="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>
      </div>

      <FieldSet legend="Study mode" error={visibleErrors.studyMode} required>
        <div className="radio-cards">
          {STUDY_MODES.map((mode) => (
            <label key={mode.value} className="radio-card">
              <input
                type="radio"
                name="studyMode"
                value={mode.value}
                checked={values.studyMode === mode.value}
                onChange={handleChange}
              />
              <span>
                <strong>{mode.label}</strong>
                <span className="radio-card__hint">{mode.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </FieldSet>

      <div className="form__row">
        <FormField label="Start date" error={visibleErrors.startDate} required>
          <input
            className="input"
            type="date"
            name="startDate"
            min={todayIso()}
            value={values.startDate}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>
        <FormField label="Hours per week" error={visibleErrors.weeklyHours} required hint="Between 1 and 40.">
          <input
            className="input"
            type="number"
            inputMode="numeric"
            name="weeklyHours"
            min="1"
            max="40"
            value={values.weeklyHours}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </FormField>
      </div>

      <FormField
        label="Learning goal"
        error={visibleErrors.goal}
        hint={`Optional. ${values.goal.length}/${GOAL_MAX_LENGTH} characters.`}
      >
        <textarea
          className="input"
          name="goal"
          rows={3}
          value={values.goal}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </FormField>

      <div className={`field ${visibleErrors.agree ? 'field--invalid' : ''}`}>
        <label className="checkbox">
          <input
            type="checkbox"
            name="agree"
            checked={values.agree}
            onChange={handleChange}
            aria-invalid={visibleErrors.agree ? true : undefined}
            aria-describedby={visibleErrors.agree ? 'agree-error' : undefined}
          />
          I agree to the learner terms and code of conduct
        </label>
        {visibleErrors.agree && (
          <p id="agree-error" className="field__error">
            {visibleErrors.agree}
          </p>
        )}
      </div>

      <div className="form__actions">
        <Button type="submit" isLoading={isSubmitting}>
          {isSubmitting ? 'Enrolling…' : 'Confirm enrolment'}
        </Button>
      </div>
    </form>
  );
}
