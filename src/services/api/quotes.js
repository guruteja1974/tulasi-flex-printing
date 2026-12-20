import { postJson } from './apiClient.js';

export function submitQuoteRequest(payload) {
  return postJson('quote', payload);
}
