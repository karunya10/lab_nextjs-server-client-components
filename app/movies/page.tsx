import axios from "axios";
import MovieCard from "../components/MovieCard";

interface Movie {
  id: number;
  title: string;
  description: string;
  brand: string;
}

export async function page() {
  const response = await axios.get("https://dummyjson.com/products?limit=10");
  const movies: Movie[] = response.data.products;
  return (
    <div>
      {movies.map((movie) => {
        return <MovieCard movie={movie} key={movie.id} />;
      })}
    </div>
  );
}

export default page;
