// utils/getImgUrl.js
export function getImgUrl(path) {
  if (!path) return ''; // pas d'image
  return `http://localhost:5000${path}`; // chemin complet vers le backend
}
