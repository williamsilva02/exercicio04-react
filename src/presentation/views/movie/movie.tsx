import { Col, Row } from "antd";
import { useGetMovieById } from "../../../application/queries/get-movie-by-id/useGetMovieById";

export default function Movie() {
    const { data: movie, isLoading } = useGetMovieById();

    return (
        <section className="movie-detail">
            {isLoading ? (
                <h1>Carregando filme...</h1>
            ) : (
                <Row>
                        <Col span={12}>
                            <figure>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
                                    alt={movie?.title}
                                />
                            </figure>
                        </Col>

                        <Col span={12}>
                            <h1>{movie?.title}</h1>
                            <ul>
                                <li>Linguagem original: {movie?.original_language}</li>
                                <li>Orçamento inicial: {movie?.budget}</li>
                            </ul>
                            <div className="description">{movie?.overview}</div>
                        </Col>
                    </Row>
            )}
        </section>
    );
}
