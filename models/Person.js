const mongoose = require("mongoose");

//create person schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number
  },
  work: {
    type: String,
    enum: ["chef", "waiter", "worker"],
    required: true,
  },
  address: {
    type: String,
    required: true
  },
  contact_No: {
    type: Number,
    required: true
  },
  email: {
    type: String,
    required: false,
    unique:true
  },
});

//create Person model
const Person = mongoose.model("Person", personSchema);
module.exports = Person;
