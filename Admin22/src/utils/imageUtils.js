
export const SUPPORTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
export const MAX_PRODUCT_IMAGES = 8;

export function createImagePreview(file, index) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve({
        file,
        preview: reader.result,
        id: `${file.name}-${file.lastModified}-${Date.now()}-${index}`,
      });
    };

    reader.onerror = () => {
      reject(new Error(`Could not preview ${file.name}.`));
    };

    reader.readAsDataURL(file);
  });
}

export function getProductImageUrl(image, apiOrigin) {
  return image.startsWith("/uploads/")
    ? `${apiOrigin}${image}`
    : image;
}
