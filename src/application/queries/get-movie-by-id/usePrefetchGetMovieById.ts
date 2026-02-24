import { useQueryClient } from "@tanstack/react-query";
import { MOVIES_QUERY_KEY } from "../get-movies/useGetMovies";
import { getMovieById } from "../../../infrastructure/movies/service";

export function usePrefetchGetMovieById() {
  const queryClient = useQueryClient();

  function prefetchGetMovieById(movieId: number) {
    queryClient.prefetchQuery({
      queryKey: [MOVIES_QUERY_KEY, movieId.toString()],
      queryFn: () =>
        getMovieById(movieId.toString()).then(({ data }) => data),
    });
  }

  return {
    prefetchGetMovieById,
  };
}
