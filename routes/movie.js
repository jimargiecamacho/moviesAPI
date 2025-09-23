//[SECTION] Activity: Dependencies and Modules
const express = require("express");
const movieController = require("../controllers/movie");
const auth = require("../auth");

const {verify, verifyAdmin} = auth;

//[SECTION] Activity: Routing Component
const router = express.Router();

router.get("/getMovies", movieController.getAllMovies);
router.get("/getMovie/:id", movieController.getMovieById);

// Protected Routes
router.post("/addMovie", verify, verifyAdmin, movieController.addMovie);
router.patch("/updateMovie/:id", verify, verifyAdmin, movieController.updateMovie);
router.delete("/deleteMovie/:id", verify, verifyAdmin, movieController.deleteMovie);
router.patch("/addComment/:id", verify, movieController.addMovieComment);
router.get("/getComments/:id", verify, movieController.getMovieComments);


//[SECTION] Activity: Export Route System
// Allows us to export the "router" object that will be accessed in our "index.js" file
module.exports = router;