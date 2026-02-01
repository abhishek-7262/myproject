import express from "express";
// import routes from "./routes/index.js";
import movieRoutes from "./routes/movieRoutes.js";




const app = express();

app.use(express.json());

app.use("/api/movies", movieRoutes);

export default app;
