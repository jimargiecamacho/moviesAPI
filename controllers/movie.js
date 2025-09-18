//[SECTION] Activity: Dependencies and Modules
const Movie = require("../models/Movie");
const { errorHandler } = require('../errorHandler');

// Add Movie
module.exports.addMovie = (req, res) => {
  const newMovie = new Movie({
    title: req.body.title,
    director: req.body.director,
    year: req.body.year,
    description: req.body.description,
    genre: req.body.genre,
    userId: req.user.id  // attach movie to logged-in user
  });

  newMovie.save()
    .then(savedMovie => {
      return res.status(201).send({
        _id: savedMovie._id,
        title: savedMovie.title,
        director: savedMovie.director,
        year: savedMovie.year,
        description: savedMovie.description,
        genre: savedMovie.genre,
        userId: savedMovie.userId,
        dateAdded: savedMovie.dateAdded
      });
    })
    .catch(saveErr => {
      console.error("Error in saving the movie: ", saveErr);
      return res.status(500).send({ error: 'Failed to save the movie' });
    });
};



// Get all movies of logged-in user
module.exports.getAllMovies = (req, res) => {
  Movie.find({})
    .then(movies => {
      if (movies.length > 0) {
        return res.status(200).send({ movies });
      } else {
        return res.status(200).send({ message: 'No movies found.' });
      }
    })
    .catch(err => {
      console.error("Error finding movies: ", err);
      return res.status(500).send({ error: 'Error finding movies.' });
    });
};

// ✅ Get movie by ID (accessible by any logged-in user)
module.exports.getMovieById = (req, res) => {
  Movie.findById(req.params.id)
    .then(foundMovie => {
      if (foundMovie) {
        return res.status(200).send({ foundMovie });
      }
      return res.status(404).send({ error: "Movie not found" });
    })
    .catch(err => {
      console.error("Error in fetching movie: ", err);
      return res.status(500).send({ error: "Failed to fetch movie" });
    });
};

// Add a comment
module.exports.addMovieComment = (req, res) => {
  if (req.user.isAdmin) {
    return res.status(403).send({ error: "Admins cannot add comments" });
  }

  const newComment = {
    text: req.body.comments, // expecting { "comments": "..." }
    userId: req.user.id,
    date: new Date()
  };

  Movie.findByIdAndUpdate(
    req.params.id,
    { $push: { comments: newComment } },
    { new: true, runValidators: true }
  )
    .then(updatedMovie => {
      if (!updatedMovie) {
        return res.status(404).send({ error: "Movie not found" });
      }
      return res.status(200).send(updatedMovie);
    })
    .catch(err => {
      console.error("Error adding comment:", err);
      return res.status(500).send({ error: "Failed to add comment" });
    });
};






// ✅ Get all comments for a movie
module.exports.getMovieComments = (req, res) => {
  Movie.findById(req.params.id)
    .populate("comments.userId", "username email") // 👈 optional: populate user info
    .then(movie => {
      if (movie) {
        return res.status(200).send({ comments: movie.comments });
      }
      return res.status(404).send({ error: "Movie not found" });
    })
    .catch(err => {
      console.error("Error in fetching comments: ", err);
      return res.status(500).send({ error: "Failed to fetch comments" });
    });
};

// ✅ Update movie by ID
module.exports.updateMovie = (req, res) => {
  Movie.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
    .then(updatedMovie => {
      if (!updatedMovie) {
        return res.status(404).send({ error: "Movie not found" });
      }
      return res.status(200).send(updatedMovie); // ✅ return object directly
    })
    .catch(err => {
      console.error("Error updating movie:", err);
      return res.status(500).send({ error: "Failed to update movie" });
    });
};



// ✅ Delete movie by ID
module.exports.deleteMovie = (req, res) => {
  Movie.findByIdAndDelete(req.params.id)
    .then(deletedMovie => {
      if (!deletedMovie) {
        return res.status(404).send({ error: "Movie not found" });
      }
      return res.status(200).send({ message: "Movie deleted", deletedMovie });
    })
    .catch(err => {
      console.error("Error deleting movie:", err);
      return res.status(500).send({ error: "Failed to delete movie" });
    });
};
