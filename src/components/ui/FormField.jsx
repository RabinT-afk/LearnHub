import { cloneElement, useId } from 'react';

/**
 * Wraps a single form control with its label, hint and error message, and
 * wires up the ARIA attributes so screen readers announce all three.
 */
export function FormField({ label, hint, error, required, children }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`field ${error ? 'field--invalid' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && <span className="field__required"> (required)</span>}
      </label>
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {cloneElement(children, {
        id,
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
        'aria-required': required || undefined,
      })}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}

/** A group of radio buttons or checkboxes, labelled by a <legend>. */
export function FieldSet({ legend, error, required, children }) {
  const id = useId();
  return (
    <fieldset className={`field ${error ? 'field--invalid' : ''}`} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="field__label">
        {legend}
        {required && <span className="field__required"> (required)</span>}
      </legend>
      {children}
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
