import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import RouteConstants from "./RouteConstants";

const PublicRoutes = ({ children }) => {
  const { isAuth } = useSelector((state) => state.auth);

  return isAuth ? children : <Navigate to={RouteConstants.LOGIN} />;
};

export default PublicRoutes;
