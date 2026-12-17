import { useEffect, useId, useRef } from 'react';

/**
 * Accessible modal built on the native <dialog> element, which provides
 * focus trapping, Escape-to-close and an inert background for free.
 * Focus returns to whatever opened the modal when it closes.
 */
export function Modal({ isOpen, onClose, title, children, footer }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      openerRef.current = document.activeElement;
      dialog.showModal();
    } else if (!isOpen) {
      if (dialog.open) dialog.close();
      openerRef.current?.focus?.();
      openerRef.current = null;
    }
  }, [isOpen]);

  // Clicking the backdrop (the dialog element itself) closes the modal.
  function handleClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog ref={dialogRef} className="modal" aria-labelledby={titleId} onClose={onClose} onClick={handleClick}>
      {isOpen && (
        <div className="modal__panel">
          <header className="modal__header">
            <h2 id={titleId}>{title}</h2>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close dialog">
              ×
            </button>
          </header>
          <div className="modal__body">{children}</div>
          {footer && <footer className="modal__footer">{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}
