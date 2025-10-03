// Add this line at the top to load environment variables
if (process.env.NODE_ENV != "production") {
  require('dotenv').config();
}

const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// Use the same database connection string as your app.js
const dbUrl = process.env.ATLAS_DB;

main()
 .then(() => {
   console.log('Successfully Connected Mongoose');
 })
 .catch((err) => {
   console.log(err);
 })

async function main() {
   await mongoose.connect(dbUrl);
}

const initDB = async () => {
  await Listing.deleteMany({});

  const ownerId = "68ddea6bc4728bed98224428"; 

  initData.data = initData.data.map((obj) => ({ ...obj, owner: ownerId }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized ...");
}

initDB();