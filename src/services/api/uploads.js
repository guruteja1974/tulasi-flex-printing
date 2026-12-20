import { getBackendEndpointUrl, getEndpointPath } from './backendConfig.js';

function parseUploadResponse(xhr) {
  if (!xhr.responseText) {
    return null;
  }

  try {
    return JSON.parse(xhr.responseText);
  } catch (error) {
    throw new Error(`Upload service returned an unreadable response (${xhr.status}).`, {
      cause: error,
    });
  }
}

export async function uploadDesignFile(file, metadata = {}, onProgress = () => {}) {
  const path = getEndpointPath('upload');
  const url = getBackendEndpointUrl(path);

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', url);
    request.responseType = 'text';
    request.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    });
    request.addEventListener('error', () => {
      reject(new Error('Network error while uploading the design file.'));
    });
    request.addEventListener('abort', () => {
      reject(new Error('Design file upload was cancelled.'));
    });
    request.addEventListener('load', () => {
      let result;
      try {
        result = parseUploadResponse(request);
      } catch (error) {
        reject(error);
        return;
      }

      if (request.status < 200 || request.status >= 300) {
        reject(new Error(
          result && typeof result.message === 'string'
            ? result.message
            : `Upload service failed with status ${request.status}.`,
        ));
        return;
      }
      resolve(result);
    });

    const formData = new FormData();
    formData.append('file', file, file.name);
    formData.append('metadata', JSON.stringify(metadata));
    request.send(formData);
  });
}
