const express = require("express");
const router = express.Router();
const MenuItem = require("./../models/menuItems");

router.post("/", async (req, res) => {
  try {
    const menuItem = new MenuItem(req.body);
    const result = await menuItem.save();
    console.log("Menu saved");
    res.status(201).json(result);
  } catch (err) {
    console.log(err);
    res.status(400).json(err, "Internal error");
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log("data fetch");
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json(err, "Internal error");
  }
});

router.get("/:tasteType", async (req, res) => {
  try {
    const tasteType = req.params.tasteType;
    if (tasteType == "spicy" || tasteType == "sour" || tasteType == "sweet") {
      const response = await MenuItem.find({ taste: tasteType });
      console.log("taste detected");
      res.status(200).json(response);
    } else {
      res.status(404).json({ message: "Invalid workType" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json(err, "Internal error");
  }
});

router.put("/:id", async (req, res) => {
  try {
    const menuId = req.params.id;
    const updatedMenu = req.body;
    const response = await MenuItem.findByIdAndUpdate(menuId, updatedMenu, {
      new: true,
      runValidators: true,
    });
    if (!response) {
      return res.status(401).json({ message: "Menu not found" });
    }
    console.log("updated successfull");
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json(err, "internal error");
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedId = req.params.id;
    const response = await MenuItem.findByIdAndDelete(deletedId);
    if (!response) {
      return res.status(401).json({ message: 'Menu Id is not found' });
    }
    console.log('data deleted');
    res.status(200).json({message: 'data deleted successful'});
    
  }
  catch (err) {
    console.log(err);
    res.status(500).json(err, 'Internal server error');
  }
});
module.exports = router;
