function readPath(value) {
  return String(value || '').trim().replace(/^\/+|\/+$/g, '');
}

export const backendConfig = Object.freeze({
  baseUrl: String(import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/g, ''),
  quotePath: readPath(import.meta.env.VITE_QUOTE_API_PATH),
  orderPath: readPath(import.meta.env.VITE_ORDER_API_PATH),
  uploadPath: readPath(import.meta.env.VITE_UPLOAD_API_PATH),
});

export function getBackendConfigurationStatus() {
  const missing = [];
  if (!backendConfig.baseUrl) {
    missing.push('VITE_API_BASE_URL');
  }

  const endpointStatus = (path, envName) => ({
    configured: Boolean(backendConfig.baseUrl && path),
    missing: [
      ...(!backendConfig.baseUrl ? ['VITE_API_BASE_URL'] : []),
      ...(!path ? [envName] : []),
    ],
  });

  return {
    quote: endpointStatus(backendConfig.quotePath, 'VITE_QUOTE_API_PATH'),
    order: endpointStatus(backendConfig.orderPath, 'VITE_ORDER_API_PATH'),
    upload: endpointStatus(backendConfig.uploadPath, 'VITE_UPLOAD_API_PATH'),
    missingBaseConfiguration: missing,
  };
}

export function getBackendEndpointUrl(endpoint) {
  if (!backendConfig.baseUrl || !endpoint) {
    throw new Error('Backend base URL and endpoint path must both be configured.');
  }

  const baseUrl = new URL(backendConfig.baseUrl);
  if (!['http:', 'https:'].includes(baseUrl.protocol)) {
    throw new Error('Backend base URL must use HTTP or HTTPS.');
  }
  baseUrl.pathname = `${baseUrl.pathname.replace(/\/+$/g, '')}/`;
  return new URL(endpoint.replace(/^\/+/g, ''), baseUrl).toString();
}

export function getEndpointPath(type) {
  const paths = {
    quote: backendConfig.quotePath,
    order: backendConfig.orderPath,
    upload: backendConfig.uploadPath,
  };
  const path = paths[type];
  if (!path) {
    throw new Error(`The backend ${type} endpoint is not configured.`);
  }
  return path;
}
