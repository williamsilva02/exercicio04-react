import { useSelector } from "react-redux";
import type { RootState } from "../../../infrastructure/store";
import { MoviesList } from "../../components/moviesList/moviesList";

export default function Favs() {
  const favorites = useSelector(
    (state: RootState) => state.favs.movies
  );

  return (
    <div className="container">
      <h1>Filmes Favoritos</h1>

      {favorites.length === 0 ? (
        <p>Nenhum filme foi adicionado aos favoritos.</p>
      ) : (
        <MoviesList movies={favorites} />
      )}
    </div>
  );
}
