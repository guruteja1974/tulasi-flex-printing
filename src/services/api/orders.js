import { postJson } from './apiClient.js';

export function submitOrderRequest(payload) {
  return postJson('order', payload);
}
