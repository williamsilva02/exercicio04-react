import { Button, Card } from "antd";
import { StarOutlined, DeleteOutlined } from "@ant-design/icons";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addMovie, removeMovie } from "../../../infrastructure/store/features/favs";

interface MovieComponentProps {
  movie: MovieSummary;
}

export function MovieCard({ movie }: MovieComponentProps) {
  const dispatch = useDispatch();
  // Busca a lista de favoritos no estado global
  const favorites = useSelector((state: any) => state.favs.movies);

  // Verifica se o filme atual já está na lista
  function isMovieAdded(movie: MovieSummary) {
    return favorites.find((m: MovieSummary) => m.id === movie.id);
  }

  return (
    <Card title={movie.title}>
      <div className="movie-item">
        <div>
          <img
            src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
            alt={movie.title}
          />
        </div>
        
        <Button type="primary" style={{ margin: '10px 0' }}>
          <Link to={`/movie/${movie.id}`}>Ver detalhes</Link>
        </Button>

        {/* Renderização condicional dos botões */}
        {isMovieAdded(movie) ? (
          <Button danger onClick={() => dispatch(removeMovie(movie))}>
            <DeleteOutlined /> Remover dos Favoritos
          </Button>
        ) : (
          <Button onClick={() => dispatch(addMovie(movie))}>
            <StarOutlined /> Favoritar
          </Button>
        )}
      </div>
    </Card>
  );
}