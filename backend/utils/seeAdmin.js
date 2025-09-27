const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

mongoose.connect("mongodb://localhost:27017/libraryDB");

async function createSuperAdmin() {
  const hashed = await bcrypt.hash("root123", 10);

  const superAdmin = new User({
    name: "Root",
    firstname: "Super",
    email: "root@library.com",
    password: hashed,
    role: "super-admin",
  });

  await superAdmin.save();
  console.log("Super admin successfully created");
  mongoose.disconnect();
}

createSuperAdmin();
