import React from "react";
import { Routes, Route } from "react-router-dom";
import { Login } from "../pages/Login";
import { Home } from "../pages/Home";
import { Email } from "../pages/Email";
import { E404 } from "../pages/Erro.jsx";
import { Filmes } from "../pages/Filmes.jsx";
import { Naves } from "../pages/Naves.jsx";
import { Personagens } from "../pages/Persons.jsx";
import { Planetas } from "../pages/Planetas.jsx";
import { PrivateRoute } from "../components/PrivateRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/Home"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />
      <Route
        path="/Email"
        element={
          <PrivateRoute>
            <Email />
          </PrivateRoute>
        }
      />
      <Route
        path="/Filmes"
        element={
          <PrivateRoute>
            <Filmes />
          </PrivateRoute>
        }
      />
      <Route
        path="/Naves"
        element={
          <PrivateRoute>
            <Naves />
          </PrivateRoute>
        }
      />
      <Route
        path="/Persons"
        element={
          <PrivateRoute>
            <Personagens />
          </PrivateRoute>
        }
      />
      <Route
        path="/Planetas"
        element={
          <PrivateRoute>
            <Planetas />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<E404 />} />
    </Routes>
  );
};

export default AppRoutes;
