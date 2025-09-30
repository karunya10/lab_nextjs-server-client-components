import FavoriteButton from "./FavoriteButton";

interface Movie {
  id: number;
  title: string;
  description: string;
}

type MovieCard = {
  movie: Movie;
};

function MovieCard({ movie }: MovieCard) {
  const { title, description } = movie;
  return (
    <div className="border-2 rounded-lg m-3 text-center">
      <h1 className="font-bold text-2xl hover:scale-105">{title}</h1>
      <div>{description}</div>
      <FavoriteButton />
    </div>
  );
}

export default MovieCard;
