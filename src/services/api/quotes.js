import { postJson } from './apiClient.js';
import { getBackendConfigurationStatus } from './backendConfig.js';

export async function submitQuoteRequest(payload) {
  const missing = getBackendConfigurationStatus().quote.missing;
  if (missing.length > 0) {
    throw new Error(`Quote service is not configured. Set ${missing.join(' and ')}.`);
  }

  return postJson('quote', payload);
}
