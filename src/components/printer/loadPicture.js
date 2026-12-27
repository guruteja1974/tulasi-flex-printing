const RETRY_MS = 1000;
const LONGEST_RETRY_MS = 15000;
const NO_ANSWER_MS = 7000;

const loading = new Map();

// Loads a picture, and keeps trying until it arrives. A failed download is asked for again. One that
// gives no answer is left running, and asked for again beside it: whichever comes first is used.
// Each new try has its own address, because the browser would otherwise wait on the same stuck download.
export function loadPicture(url) {
  if (!loading.has(url)) {
    loading.set(url, new Promise((resolve) => {
      let tries = 0;
      let next = 0;
      let done = false;

      const attempt = () => {
        tries += 1;
        const image = new Image();
        const tryAgainIn = (ms) => {
          clearTimeout(next);
          next = setTimeout(attempt, ms);
        };
        image.onload = () => {
          if (done) return;
          done = true;
          clearTimeout(next);
          resolve(image);
        };
        image.onerror = () => {
          if (!done) tryAgainIn(Math.min(RETRY_MS * tries, LONGEST_RETRY_MS));
        };
        image.src = tries === 1 ? url : `${url}?try=${tries}`;
        // Waits longer each time, so that a slow connection is not filled with copies.
        tryAgainIn(NO_ANSWER_MS * 2 ** (tries - 1));
      };
      attempt();
    }));
  }
  return loading.get(url);
}
