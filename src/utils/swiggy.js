// Central place for Swiggy's location and image URL helpers.
export const LAT = 28.5131443;
export const LNG = 77.479608;

export const SWIGGY_IMAGE_BASE =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto";

export function getRestaurantImage(imageId, width = 660) {
  if (!imageId) return null;
  return `${SWIGGY_IMAGE_BASE},w_${width}/${encodeURI(imageId)}`;
}

export function getDishImage(imageId, width = 208) {
  if (!imageId) return null;
  return `${SWIGGY_IMAGE_BASE},w_${width}/${encodeURI(imageId)}`;
}

// Swiggy serves prices in paise.
export function formatPrice(paise) {
  const rupees = Number(paise || 0) / 100;
  return Number.isInteger(rupees) ? rupees.toString() : rupees.toFixed(2);
}
