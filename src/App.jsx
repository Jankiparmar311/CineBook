import { Route, Routes } from "react-router-dom";
import RouteConstants from "./routes/RouteConstants";
import {
  Header,
  Home,
  Login,
  MovieDetail,
  Profile,
  Register,
} from "./routes/routeImport";
import PublicRoutes from "./routes/PublicRoutes";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path={RouteConstants.HOME} element={<Home />} />
        <Route path={RouteConstants.LOGIN} element={<Login />} />
        <Route path={RouteConstants.SIGNUP} element={<Register />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route
          path={RouteConstants.PROFILE}
          element={
            <PublicRoutes>
              <Profile />
            </PublicRoutes>
          }
        />
      </Routes>
    </>
  );
};

export default App;
