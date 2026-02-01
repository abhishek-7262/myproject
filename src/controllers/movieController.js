import Movie from "../models/Movie.js";

// Get movies (limit for safety)
export const getMovies = async (req, res) => {
  const {imdb,filters}=req.body

  let page=Number(filters.page)||1
  let limit=Number(filters.limit)||10
  let skip=(page-1)*limit

  let filter={
    "imdb.rating":{$gt:imdb}
  }
  try {
    const totalDocs=await Movie.countDocuments(filter)
    const movies = await Movie.find(filter)
    .sort({"imdb.rating":-1})
    .skip(skip)
    .limit(limit)
    .select({
      title:1,
      year:1,
      "imdb.rating":1
    });
    res.status(200).json({
      success: true,
      page,
      limit,
      totalDocs,
      totalPages: Math.ceil(totalDocs / limit),
      results: movies
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get movie by title
export const getMovieByTitle = async (req, res) => {
  try {
    const movie = await Movie.findOne({ title: req.params.title });
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//movie by year
export const movieByYear=async(req,res)=>{
  try{
  const movie=await Movie.find({
    $expr:{$gt:[{$size:"$directors"},3]}
  }).limit(1)
    res.status(200).send(movie)
  }catch(err){
    console.log(err)
  }
}
