const LONGEST_SIDE = 1600;
const LARGEST_FILE = 1_200_000;

const toBlob = (canvas, type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

// Makes a phone photo small enough for the website: upright, at most 1600 pixels, WebP or JPEG.
// Drawing it again also removes the place and time that phones store in photos.
export async function preparePhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    let side = Math.min(LONGEST_SIDE, Math.max(image.naturalWidth, image.naturalHeight));
    for (let quality = 0.86; ; quality -= 0.1) {
      const scale = side / Math.max(image.naturalWidth, image.naturalHeight);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      let blob = await toBlob(canvas, 'image/webp', quality);
      if (blob?.type !== 'image/webp') {
        // Safari cannot make WebP. JPEG has no transparency, so the background becomes white.
        context.globalCompositeOperation = 'destination-over';
        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        blob = await toBlob(canvas, 'image/jpeg', quality);
      }
      if (blob.size <= LARGEST_FILE || quality < 0.5) return blob;
      side = Math.round(side * 0.85);
    }
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const toBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
