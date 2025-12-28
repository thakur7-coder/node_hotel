const mongoose = require("mongoose");
//const mongoURL = "mongodb://localhost:27017/hotels";
const mongoURL = "mongodb://127.0.0.1:27017/hotels";

//setup mongodb connection
mongoose
  .connect(mongoURL)
  .catch((err) => console.error("MongoDB connection error:", err));

//Get default connection
const db = mongoose.connection;

//default Event Listners
db.on("connected", () => {
  console.log("connected to Mongodb server");
});
db.on("error", () => {
  console.log("error in server");
});
db.on("disconnected", () => {
  console.log("disconnected server");
});

//export database connection
module.exports = db;
