const express = require("express");
const router = express.Router();
const Person = require("./../models/Person"); //.. means do files peeche hai
const e = require("express");

router.post("/", async (req, res) => {
  //send the data in database
  try {
    const data = req.body; //data come from postman by client in body
    const newPerson = new Person(data); //data take in newPerson
    const response = await newPerson.save(); //before data saved do wait
    console.log("data saved");
    res.status(200).json(response); //extract data in json format
  } catch (err) {
    console.log(err);
    res.status(500).json(err, "Internal error");
  }
});

router.get("/", async (req, res) => {
  //to see or get the data
  try {
    const data = await Person.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json(err, "Internal error");
  }
});

router.get("/:workType", async (req, res) => {
  //get data according to worktype
  try {
    const workType = req.params.workType;
    if (workType == "chef" || workType == "worker" || workType == "waiter") {
      const response = await Person.find({ work: workType });
      console.log("response fetched");
      res.status(200).json(response);
    } else {
      res.status(404).json({ message: "Invalid workType" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json(err, "internal error");
  }
});

router.put("/:Id", async (req, res) => {
  try {
    const personId = req.params.Id; //extract the id from UrL paramaters
    const updatedPersonData = req.body; //updated date for the person

    const response = await Person.findByIdAndUpdate(
      personId,
      updatedPersonData,
      {
        new: true, //return updated document
        runValidators: true, //run mongoose validation
      }
    );

    if (!response) {
      return res.status(404).json({ error: "Person not found" });
    }
    console.log("date updated");
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status().json(err, "internal error");
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const dlte = req.params.id;
    const response = await Person.findByIdAndRemove(dlte);
    if (!response) {
      return res.status(404).json({ error: "Person not found" });
    }
    console.log("data deleted");
    res.status(200).json({ message: "Person deleted successfully"});
  } catch (err) {
    console.log(err);
    res.status(500).json( err, "Internal error");
  }
});

module.exports = router;
