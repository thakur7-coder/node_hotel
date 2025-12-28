const express = require("express");
const app = express();
const db = require("./db");

const bodyParser = require("body-parser");
app.use(bodyParser.json());


app.get("/", (req, res) => {
  res.send("Hello World..How I can help you!");
});

//import router files of person
const personRoutes = require('./routes/personRoutes');
app.use("/person",personRoutes);

//import router files or menu Items
const menuRoutes = require('./routes/menuRoutes');
app.use('/menuItems', menuRoutes);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
