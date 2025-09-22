// backend/hash.js
const bcrypt = require('bcryptjs');

const password = "Sup3r-@dmin";               // change ce mot de passe si tu veux
const hashed = bcrypt.hashSync(password, 10);

console.log("Mot de passe en clair :", password);
console.log("Hash bcrypt :", hashed);

// $2b$10$aQIbeQxQhNO/qWCG7txZSuVlE2KP8ko2OfktvXjJVoZz0NAenll12