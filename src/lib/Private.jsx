import { Outlet, Navigate } from "react-router-dom";

const Private = () => {
    const Token = JSON.parse(localStorage.getItem("token"));      
  return Token ? <Outlet /> : <Navigate to="/" />;
};
export default Private;
