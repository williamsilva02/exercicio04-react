import { Row, Col } from "antd";
import type { MovieSummary } from "../../../domain/entities/movie-summary";
import { MovieCard } from "../movieCard/movieCard";

interface MoviesListProps {
  movies?: MovieSummary[];
}

export function MoviesList({ movies }: MoviesListProps) {
  return (
    <Row gutter={[24, 24]}>
      {movies?.map((movie) => (
        <Col key={movie.id} span={6}>
          <MovieCard movie={movie} />
        </Col>
      ))}
    </Row>
  );
}
