import express from "express";
const router = express.Router();

import { getMovies, getMovieByTitle, movieByYear } from "../controllers/movieController.js";

router.get("/year",movieByYear)
router.get("/", getMovies);
router.get("/:title", getMovieByTitle);

export default router;
