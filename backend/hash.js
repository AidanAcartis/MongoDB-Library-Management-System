// backend/hash.js
const bcrypt = require('bcryptjs');

const password = "Sup3r-@dmin";               // change this password if you want
const hashed = bcrypt.hashSync(password, 10);

console.log("Clear password :", password);
console.log("Hash bcrypt :", hashed);

// $2b$10$aQIbeQxQhNO/qWCG7txZSuVlE2KP8ko2OfktvXjJVoZz0NAenll12  (hashed password)