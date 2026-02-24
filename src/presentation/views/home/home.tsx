import { Row, Col } from "antd";
import { MovieCard } from "../../components/movieCard/movieCard";
import { useGetMovies } from "../../../application/queries/get-movies/useGetMovies";
import type { MovieSummary } from "../../../domain/entities/movie-summary";

export default function Home() {
  const { data, isLoading } = useGetMovies();

  return (
    <div className="container">
      {isLoading ? (
        <h1>Carregando filmes...</h1>
      ) : (
          <Row gutter={[24, 24]}>
            {data?.results.map((movie: MovieSummary) => (
              <Col key={movie.id} xs={24} sm={12} md={8} lg={6}>
                <MovieCard movie={movie} />
              </Col>
            ))}
          </Row>
      )}
    </div>
  );
}
