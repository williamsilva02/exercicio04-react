import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMovieById } from "../../../infrastructure/movies/service";
import { MOVIES_QUERY_KEY } from "../get-movies/useGetMovies";

export function useGetMovieById() {
  const { movieId } = useParams();

  return useQuery({
    queryKey: [MOVIES_QUERY_KEY, movieId],
    queryFn: () => getMovieById(movieId as string).then(({ data }) => data),
  });
}
