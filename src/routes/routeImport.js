import { lazy } from "react";

export const Home = lazy(() => import("../modules/Home/pages/index"));
export const Login = lazy(() => import("../modules/Auth/pages/Login"));
export const Register = lazy(() => import("../modules/Auth/pages/Register"));

export const Header = lazy(() => import("../modules/layout/components/Header"));
export const Profile = lazy(() =>
  import("../modules/layout/components/Profile")
);
export const MovieDetail = lazy(() =>
  import("../modules/Home/pages/MovieDetail")
);
