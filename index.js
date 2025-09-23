const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//Routes Middleware
const movieRoutes = require("./routes/movie");
const userRoutes = require("./routes/user");

require('dotenv').config();

// Server setup
const app = express();
// const port = 4000;
app.use(cors());
app.use(express.json());

// Database connection
// Connecting to MongoDB Atlas
mongoose.connect(process.env.MONGODB_STRING);
// Set notifications for connection success or failure
let db = mongoose.connection; 
db.on("error", console.error.bind(console, "connection error"));
mongoose.connection.once('open', () => console.log('Now connected to MongoDB Atlas.'));

app.use("/users", userRoutes);
app.use("/movies", movieRoutes);

if(require.main === module){
	app.listen(process.env.PORT || 4000, () => {
	    console.log(`API is now online on port ${ process.env.PORT || 4000 }`)
	});
}

module.exports = { app, mongoose };