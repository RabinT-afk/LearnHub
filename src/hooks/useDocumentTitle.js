import { useEffect } from 'react';

const APP_NAME = 'LearnHub';

/** Sets the browser tab title, which screen readers also announce on navigation. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME;
  }, [title]);
}
