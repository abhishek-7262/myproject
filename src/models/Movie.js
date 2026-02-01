import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: String,
    plot: String,
    genres: [String],
    runtime: Number,
    rated: String,
    cast: [String],
    directors: [String],
    writers: [String],
    languages: [String],
    released: Date,
    year: Number,

    imdb: {
      rating: Number,
      votes: Number,
      id: Number,
    },

    tomatoes: {
      viewer: {
        rating: Number,
        numReviews: Number,
      },
      critic: {
        rating: Number,
        numReviews: Number,
      },
      fresh: Number,
      rotten: Number,
      lastUpdated: Date,
    },

    countries: [String],
    type: String,
    fullplot: String,
  },
  {
    collection: "movies", // 👈 IMPORTANT
    timestamps: false,
  }
);

export default mongoose.model("Movie", movieSchema);
