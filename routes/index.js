const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
//Route to get all products
router.get("/users", userController.getAllUsers);
//create
router.post("/users", userController.createUsers);
module.exports = router;