//[SECTION] Dependencies and Modules
const express = require("express");
const userController = require("../controllers/user");
const auth = require("../auth");

const { verify, isLoggedIn } = auth;

//[SECTION] Routing Component
const router = express.Router();


//[SECTION] Route for user registration
router.post("/register", userController.register);

//[SECTION] Route for user authentication
router.post("/login", userController.login);

//[Section] Activity: Route for retrieving user details
router.get("/details", verify, userController.getProfile);

//[SECTION] Export Route System
module.exports = router;