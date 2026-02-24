import { createSlice } from "@reduxjs/toolkit";
import type { MovieSummary } from "../../../domain/entities/movie-summary";

const initialState: { movies: MovieSummary[] } = {
  movies: [],
};

export const favsSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    addMovie: (state, action) => {
      state.movies = state.movies.concat(action.payload);
    },
    removeMovie: (state, action) => {
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload.id
      );
    },
  },
});

export const { addMovie, removeMovie } = favsSlice.actions;
export default favsSlice.reducer;
