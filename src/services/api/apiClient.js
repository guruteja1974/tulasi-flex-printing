import { getBackendEndpointUrl, getEndpointPath } from './backendConfig.js';

async function parseResponse(response) {
  const body = await response.text();
  if (!body) {
    return null;
  }

  try {
    return JSON.parse(body);
  } catch (error) {
    throw new Error(`Backend returned an unreadable response (${response.status}).`, {
      cause: error,
    });
  }
}

export async function postJson(endpointType, payload) {
  const path = getEndpointPath(endpointType);
  const response = await fetch(getBackendEndpointUrl(path), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = await parseResponse(response);

  const explicitlyRejected = result
    && typeof result === 'object'
    && result.success === false;

  if (!response.ok || explicitlyRejected) {
    const message = result && typeof result.message === 'string'
      ? result.message
      : response.ok
        ? 'Backend rejected the request.'
        : `Backend request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return result;
}
