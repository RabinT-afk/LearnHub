/**
 * Small HTTP client used by every API module.
 *
 * The app has no real backend, so it reads JSON files from /public/data.
 * To make loading and error states realistic (and easy to demo), requests
 * are given a short artificial delay and can be forced to fail by adding
 * `?simulateError=1` to any URL in the browser.
 */

const BASE_URL = import.meta.env.BASE_URL + 'data';
const MIN_DELAY_MS = 350;
const MAX_DELAY_MS = 800;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

function shouldSimulateError() {
  return new URLSearchParams(window.location.search).has('simulateError');
}

export async function getJson(path, { signal } = {}) {
  const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
  await wait(delay, signal);

  if (shouldSimulateError()) {
    throw new ApiError('The server could not be reached. Please try again.', 503);
  }

  const response = await fetch(`${BASE_URL}/${path}`, { signal });
  if (!response.ok) {
    throw new ApiError(`Request failed (${response.status})`, response.status);
  }
  return response.json();
}

/** Simulates a POST request, e.g. submitting an enrolment. */
export async function postJson(_path, body) {
  await wait(700);
  if (shouldSimulateError()) {
    throw new ApiError('Your enrolment could not be saved. Please try again.', 500);
  }
  return { ok: true, receivedAt: new Date().toISOString(), ...body };
}
