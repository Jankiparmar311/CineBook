import { createSlice } from "@reduxjs/toolkit";
import cookies from "js-cookie";

const initialState = {
  isAuth: cookies.get("token") || false,
  user: cookies.get("user") ? JSON.parse(cookies.get("user")) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setIsAuth: (state, action) => {
      state.isAuth = action.payload;
    },
    setUserData: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { setIsAuth, setUserData } = authSlice.actions;
export default authSlice.reducer;
