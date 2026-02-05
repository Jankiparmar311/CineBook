import { combineReducers } from "@reduxjs/toolkit";
import authSlice from "../modules/Auth/slice/authSlice";
import homeSlice from "../modules/Home/slice/homeSlice";

const reducer = combineReducers({
  auth: authSlice,
  home: homeSlice,
});

export default reducer;
