import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = { loading: false, movies: null, movieDetail: null };

export const getAllMovies = createAsyncThunk("movie/getAllMovies", async () => {
  const response = await axios.get("https://api.tvmaze.com/shows");
  return response.data;
});

export const getMovieDetails = createAsyncThunk(
  "movie/getMovieDetails",
  async (payload) => {
    const response = await axios.get(`https://api.tvmaze.com/shows/${payload}`);
    return response.data;
  }
);

const homeSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAllMovies.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getAllMovies.fulfilled, (state, action) => {
      state.loading = false;
      state.movies = action.payload;
    });
    builder.addCase(getAllMovies.rejected, (state) => {
      (state.loading = false), (state.movies = null);
    });

    builder.addCase(getMovieDetails.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getMovieDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.movieDetail = action.payload;
    });
    builder.addCase(getMovieDetails.rejected, (state) => {
      (state.loading = false), (state.movieDetail = null);
    });
  },
});

export const { setLoading } = homeSlice.actions;
export default homeSlice.reducer;
